import {useCallback, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';
import {StackActions, useFocusEffect} from '@react-navigation/native';
import delay from 'lodash/delay';
import {SetToast} from 'src/redux/redux.actions';
import {
  getMobile,
  getPoiNumber,
  getUserConsumerId,
  getUserDetails,
  getUserUpgradeConsumerRules,
} from 'src/redux/redux.selectors';
import {nafathPurpose, nafathSource} from '../constants';
import {handleNafathCancelAction} from '../utils/handleNafathCancelAction';
import {handleNafathPurpose} from '../utils/handleNafathPurpose';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {handleError} from 'urpay/utils/errorHandler';
import {ERROR_CODES} from 'src/constants/errorCodes';
import {InitiateNafathConsumerVerificationResType} from 'src/api/authentication.types';
import {IGetNafathRequestStatusTypeResType} from '../api/verification.types';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {VerificationScreenNames, IVerificationStates} from '../types';
import {VerificationContext} from '../context';
import AppContext, {NEW_MOBILE_NUMBER} from 'urpay/utils/AppContext';
import {PublicRoutes} from 'src/v2/routes/RoutesList';

// Constants
const NUMBER_OF_ATTEMPTS = 36; // Match original logic (36 attempts * 5 seconds = 3 minutes)

interface IReturnProps {
  initiateNafathConsumerVerification: () => Promise<void>;
  isNumberExpired: boolean;
  isLoading: boolean;
  nafathBodyRes: InitiateNafathConsumerVerificationResType;
  handleBackAction: () => void;
  handleCancelAction: () => void;
  getNafathRequestStatus: () => Promise<void>;
  mobileChangedSuccess: boolean;
}

export const useNafath = (): IReturnProps => {
  const {params} = useRoute();
  const {purpose: incomingPurpose, source: incomingSource} =
    params || ({} as any);

  const multiStepContext = useMultiStepFlow<
    VerificationScreenNames,
    IVerificationStates
  >(VerificationContext);
  const {t} = useTranslation();

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeAttempts = useRef(0);
  const nafathRequestId = useRef<string | null>(null);
  const isActiveRef = useRef(true);
  const delayedTimeoutIdsRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const clearAllDelayedTimeouts = () => {
    delayedTimeoutIdsRef.current.forEach((timeoutId) => {
      clearTimeout(timeoutId as any);
    });
    delayedTimeoutIdsRef.current = [];
  };

  const [isNumberExpired, setNumberExpired] = useState(false);
  const [mobileChangedSuccess, setMobileChangedSuccess] = useState(false);
  const [nafathBodyRes, setNafathBodyRes] =
    useState<InitiateNafathConsumerVerificationResType>({
      transId: '',
      random: undefined,
      nafathRequestId: '',
    });
  const [isLoading, setIsLoading] = useState(false);

  const userConsumerId = useSelector(getUserConsumerId);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const userDetails = useSelector(getUserDetails);
  const customerMobile = useSelector(getMobile);
  const poiNumber = useSelector(getPoiNumber);

  const newMobileNumber = AppContext.get(NEW_MOBILE_NUMBER);

  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const getPurpose = useCallback(() => {
    if (userDetails?.isNafathNeeded) {
      return nafathPurpose.NAFATH_NEEDED;
    } else if (upgradeConsumerRules.requiresNafath) {
      return nafathPurpose.UPGRADE_TIER;
    } else if (incomingPurpose === nafathPurpose.UPDATE_PHONE_NUMBER)
      return nafathPurpose.UPDATE_PHONE_NUMBER;
  }, [incomingPurpose]);

  const getSource = useCallback(() => {
    if (incomingPurpose === nafathPurpose.UPDATE_PHONE_NUMBER) {
      return incomingSource;
    }
    return null;
  }, [incomingPurpose, incomingSource]);

  const purpose = useRef(getPurpose()).current;
  const source = useRef(getSource()).current;

  const handleNafathCallback = useCallback(
    (
      nafathStatus: IGetNafathRequestStatusTypeResType['nafathRequestStatus']
    ) => {
      if (!isActiveRef.current) {
        return;
      }
      if (nafathStatus === 'COMPLETED') {
        dispatch(SetToast(t('Verification.SuccessMsg1'), 'success'));
      } else if (nafathStatus === 'REJECTED') {
        dispatch(SetToast(t('LoginReg.AllSet.ErrorMsg1'), 'danger'));
      } else if (nafathStatus === 'EXPIRED') {
        dispatch(SetToast(t('LoginReg.AllSet.ErrorMsg2'), 'danger'));
      } else {
        dispatch(SetToast(t('Verification.ErrorMsg2'), 'danger'));
      }
      const timeoutId = delay(async () => {
        if (!isActiveRef.current) {
          return;
        }
        await handleNafathPurpose(
          purpose,
          source,
          nafathStatus,
          userConsumerId,
          multiStepContext,
          navigation
        );
      }, 3000) as unknown as ReturnType<typeof setTimeout>;
      delayedTimeoutIdsRef.current.push(timeoutId);
    },
    [dispatch, t, multiStepContext, userConsumerId]
  );

  const getNafathRequestStatus = useCallback(async () => {
    if (!nafathRequestId?.current) {
      return;
    }
    try {
      const response = await API.API_Calls.Verification.getNafathRequestStatus({
        nafathRequestId: nafathRequestId.current,
      });
      if (response.withError === true) {
        handleError(response, dispatch, undefined);
      } else {
        if (response.body?.nafathRequestStatus !== 'IN_PROGRESS') {
          handleNafathCallback(response.body?.nafathRequestStatus as any);
          clearInterval(timerRef.current as any);
        }
      }
    } catch (e: any) {
      if (e.errorCode === ERROR_CODES.SESSION_EXPIRED) {
        clearInterval(timerRef.current as any);
        Util.SharedProcess.Logout();
      } else {
        handleError(e, dispatch, undefined);
      }
    }
  }, [handleNafathCallback]);

  // Ported from v1: src/features/verification/hooks/useVerificationStatusChecker.js
  // For UPDATE_PHONE_NUMBER + PRE_LOGIN, call preLogin API to check isMobileChanged
  const fetchPreLoginStatus = useCallback(async () => {
    if (
      purpose !== nafathPurpose.UPDATE_PHONE_NUMBER ||
      source !== nafathSource.PRE_LOGIN
    ) {
      return;
    }
    try {
      const response = await API.API_Calls.Authentication.preLogin({
        mobile: customerMobile,
        poiNum: poiNumber,
        nafathRequestId: nafathRequestId.current ?? undefined,
      });

      if (response.body?.nafathRequestStatus === 'REJECTED') {
        dispatch(SetToast(t('LoginReg.AllSet.ErrorMsg1'), 'danger'));
        clearInterval(timerRef.current as any);
        navigation.dispatch(
          StackActions.replace(
            PublicRoutes.AUTHENTICATION.CHANGE_MOBILE_NAFATH_GUIDE
          )
        );
        return;
      }

      const isBulkUser = Util.Functions.isBulkUser();

      if (response.body?.isMobileChanged === false) {
        clearInterval(timerRef.current as any);
        if (isBulkUser) {
          dispatch(SetToast(t('Verification.SuccessMsg1'), 'success'));
          navigation.popToTop();
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.REGISTRATION_DATE_OF_BIRTH
          );
        } else {
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.ChangeMobileSuccess
          );
        }
        setMobileChangedSuccess(true);
      }
    } catch {
      // Silent catch - preLogin status check is supplementary to nafath polling
    }
  }, [customerMobile, poiNumber, dispatch, t, navigation]);

  const initiateNafathConsumerVerification = useCallback(async () => {
    try {
      setIsLoading(true);
      const response =
        await API.API_Calls.Authentication.initiateNafathConsumerVerification({
          purpose: 'Id Verification',
        });
      if (response.withError === true) {
        handleError(response, dispatch, undefined);
        const timeoutId = delay(() => {
          if (!isActiveRef.current) {
            return;
          }
          handleCancelAction();
        }, 3000) as unknown as ReturnType<typeof setTimeout>;
        delayedTimeoutIdsRef.current.push(timeoutId);
      } else if (response.body) {
        setNafathBodyRes(response.body);
        nafathRequestId.current = response.body?.nafathRequestId;
      }
    } catch (e) {
      handleError(e, dispatch, undefined);
      const timeoutId = delay(() => {
        if (!isActiveRef.current) {
          return;
        }
        handleCancelAction();
      }, 3000) as unknown as ReturnType<typeof setTimeout>;
      delayedTimeoutIdsRef.current.push(timeoutId);
    } finally {
      setIsLoading(false);
    }
  }, [multiStepContext?.setActiveVerificationStep]);

  useFocusEffect(
    useCallback(() => {
      isActiveRef.current = true;
      setNumberExpired(false);
      timeAttempts.current = NUMBER_OF_ATTEMPTS;
      const delayId = delay(() => {
        if (!isActiveRef.current) {
          return;
        }
        timerRef.current = setInterval(async () => {
          if (!isActiveRef.current) {
            return;
          }
          getNafathRequestStatus();
          fetchPreLoginStatus();
          timeAttempts.current -= 1;
          if (timeAttempts.current <= 0) {
            clearInterval(timerRef.current as any);
            setNumberExpired(true);
            handleNafathCallback('EXPIRED');
          }
        }, 5000);
      }, 5000) as unknown as ReturnType<typeof setTimeout>;

      return () => {
        isActiveRef.current = false;
        clearTimeout(delayId as any);
        clearInterval(timerRef.current as any);
        clearAllDelayedTimeouts();
      };
    }, [getNafathRequestStatus, handleNafathCallback, fetchPreLoginStatus])
  );

  useEffect(() => {
    return () => {
      isActiveRef.current = false;
      clearInterval(timerRef.current as any);
      clearAllDelayedTimeouts();
    };
  }, []);

  const handleBackAction = useCallback(() => {
    if (purpose === nafathPurpose.UPDATE_PHONE_NUMBER) {
      navigation.goBack();
    } else {
      multiStepContext?.setActiveVerificationStep(0);
    }
  }, [multiStepContext?.setActiveVerificationStep, navigation]);

  const handleCancelAction = useCallback(() => {
    return handleNafathCancelAction(
      purpose,
      source,
      userDetails?.isNafathNeeded,
      multiStepContext,
      navigation
    );
  }, [
    userDetails?.isNafathNeeded,
    multiStepContext?.setActiveVerificationStep,
  ]);

  return {
    initiateNafathConsumerVerification,
    isNumberExpired,
    isLoading,
    nafathBodyRes,
    handleBackAction,
    handleCancelAction,
    getNafathRequestStatus,
    mobileChangedSuccess,
  };
};
