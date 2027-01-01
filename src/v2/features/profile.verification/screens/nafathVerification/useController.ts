import {
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';
import {
  DeviceEventEmitter,
  Linking,
  Platform,
  AppState,
  EmitterSubscription,
} from 'react-native';
import {
  getMobile,
  getPoiNumber,
  getUserConsumerId,
  getUserDetails,
  getUserUpgradeConsumerRules,
} from 'src/redux/redux.selectors';
import {PrivateRoutes, PublicRoutes} from 'src/v2/routes/RoutesList';
import {StackActions} from '@react-navigation/core';
import {SetToast} from 'src/redux/redux.actions';
import API from 'src/api';
import {crashlyticsRecordError} from 'src/util';
import AppContext, {NEW_MOBILE_NUMBER} from 'src/util/AppContext';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import {FIREBASE_REGISTRATION_FLOW} from 'src/firebase/constant';
import {
  isNafathAppInstalled,
  nafathAppUri,
  nafathStoreUrl,
  nafathPurpose as PURPOSE,
  nafathSource as SOURCE,
} from 'src/v2/features/verification/constants';
import {Util} from 'urpay/utils';
import _ from 'lodash';
import {useTheme} from 'src/Theme/useTheme';
import {handleNafathCancelAction} from '../../utils/handleNafathCancelAction';
import {InitiateNafathConsumerVerificationResType} from 'src/api/authentication.types';
import {
  IVerificationStates,
  VerificationScreenNames,
} from 'src/v2/features/verification';
import {VerificationContext} from 'src/v2/features/verification/context';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';

export const useNafathVerificationController = () => {
  const {params} = useRoute();
  const {
    purpose: incomingPurpose,
    source: incomingSource,
    nafathPurposeId,
    random,
  } = params || ({} as any);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const multiStepContext = useMultiStepFlow<
    VerificationScreenNames,
    IVerificationStates
  >(VerificationContext);
  const {AppStylesV2} = useTheme();
  const userConsumerId = useSelector(getUserConsumerId);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const userDetails = useSelector(getUserDetails);
  const customerMobile = useSelector(getMobile);
  const newMobileNumber = AppContext.get(NEW_MOBILE_NUMBER);
  const poiNumber = useSelector(getPoiNumber);

  const eventRef = useRef<EmitterSubscription>();
  const timerRef = useRef<ReturnType<typeof setInterval>>();
  const timeAttepts = useRef(0);
  const counter = useRef(0);
  const hasHandledTerminalResultRef = useRef(false);
  const lastCall = useRef<Date | null>(null);

  const [isNumberExpired, setNumberExpired] = useState(false);
  const [nafathBodyRes, setNafathBodyRes] =
    useState<InitiateNafathConsumerVerificationResType>({
      transId: '',
      random: random || undefined,
      nafathRequestId: '',
    });

  const [isLoading, setIsLoading] = useState(false);
  const [mobileChangedSuccess, setMobileChangedSuccess] = useState(false);

  const stepsContents = useMemo(
    () => [
      {
        iconName: require('../../../../../assets/img/nafath.png'),
        TextContent: 'NafathVerf.IconicButton1',
        iconFill: AppStylesV2.background_light,
      },
      {
        iconName: 'Mobile',
        TextContent: 'NafathVerf.IconicButton2',
        iconFill: AppStylesV2.background_light,
        bgColor: AppStylesV2.background_warning,
      },
      {
        iconName: 'URPayLogoPic',
        TextContent: 'NafathVerf.IconicButton3',
        iconFill: AppStylesV2.background_light,
        bgColor: AppStylesV2.background_accent,
      },
    ],
    [AppStylesV2]
  );

  const getPurpose = useCallback(() => {
    if (userDetails?.isNafathNeeded) {
      return PURPOSE.NAFATH_NEEDED;
    } else if (upgradeConsumerRules.requiresNafath) {
      return PURPOSE.UPGRADE_TIER;
    } else if (incomingPurpose === PURPOSE.UPDATE_PHONE_NUMBER)
      return PURPOSE.UPDATE_PHONE_NUMBER;
  }, [
    userDetails?.isNafathNeeded,
    upgradeConsumerRules.requiresNafath,
    incomingPurpose,
  ]);

  const getSource = useCallback(() => {
    if (incomingPurpose === PURPOSE.UPDATE_PHONE_NUMBER) {
      return incomingSource;
    }
    return null;
  }, [incomingPurpose, incomingSource]);

  const purpose = useRef(getPurpose()).current;
  const source = useRef(getSource()).current;

  const callConsumerDetails = () => {
    try {
      Util.SharedProcess.GetConsumerDetails(userConsumerId, false, true).then();
    } catch {
      crashlyticsRecordError(
        new Error('NafathVerification, callConsumerDetails Failed,')
      );
    }
  };

  const preLogin = async () => {
    const response = await API.API_Calls.Authentication.preLogin({
      mobile: customerMobile,
      poiNum: poiNumber,
    });

    // Check if Nafath request was rejected
    if (response.body?.nafathRequestStatus === 'REJECTED') {
      dispatch(SetToast(t('LoginReg.AllSet.ErrorMsg1'), 'danger'));
      navigation.dispatch(
        StackActions.replace(
          PublicRoutes.AUTHENTICATION.CHANGE_MOBILE_NAFATH_GUIDE
        )
      );
      return;
    }

    setMobileChangedSuccess(response.body.isMobileChanged === false);
  };

  const afterLoginVerification = async () => {
    try {
      // For AFTER_LOGIN flow, check if mobile has been changed
      if (userDetails?.mobile === newMobileNumber) {
        setMobileChangedSuccess(true);
      }
    } catch {
      crashlyticsRecordError(
        new Error('NafathVerification, afterLoginVerification Failed')
      );
    }
  };

  const fetchConsumerDetails = () => {
    try {
      if (lastCall.current) {
        const now = new Date();
        let seconds = parseInt(
          ((now.getTime() - lastCall.current.getTime()) / 1000).toString()
        );
        if (seconds < 15) {
          return;
        }
      }
      lastCall.current = new Date();
      if (userDetails?.isNafathNeeded) {
        callConsumerDetails();
      }
      if (upgradeConsumerRules.requiresNafath) {
        Util.SharedProcess.getUpgradeConsumerRules().then((response) => {
          if (purpose === PURPOSE.UPGRADE_TIER && !response.requiresNafath) {
            callConsumerDetails();
          }
        });
      }
      if (purpose === PURPOSE.UPDATE_PHONE_NUMBER) {
        if (source === SOURCE.PRE_LOGIN) {
          preLogin().then();
        } else if (source === SOURCE.AFTER_LOGIN) {
          afterLoginVerification().then();
        }
      }
    } catch {
      crashlyticsRecordError(
        new Error('NafathVerification, fetchConsumerDetails Failed')
      );
    }
  };

  const checkNafatch = (force = false, errorCode?: string) => {
    if (purpose === PURPOSE.UPDATE_PHONE_NUMBER) {
      if (
        source === SOURCE.AFTER_LOGIN &&
        newMobileNumber === userDetails?.mobile
      ) {
        callbackHandle(true);
        clearInterval(timerRef.current);
      } else if (source === SOURCE.PRE_LOGIN && mobileChangedSuccess) {
        callbackHandle(true);
        clearInterval(timerRef.current);
        AppContext.put(NEW_MOBILE_NUMBER, null);
      }
    } else if (
      !userDetails?.isNafathNeeded &&
      !upgradeConsumerRules.requiresNafath
    ) {
      callbackHandle(true);
      clearInterval(timerRef.current);
    } else if (force) {
      callbackHandle(false, errorCode);
    }
  };

  const getErrorMessage = (errorCode?: string) => {
    switch (purpose) {
      case PURPOSE.UPDATE_PHONE_NUMBER:
        return t('LogIn&Register.urpayLogN.ErrorMsg2');
      case PURPOSE.NAFATH_NEEDED:
      case PURPOSE.UPGRADE_TIER:
      default:
        return errorCode
          ? API.getErrorMessage(errorCode)
          : t('Verification.ErrorMsg2');
    }
  };

  const callbackHandle = (nafathSuccess: boolean, errorCode?: string) => {
    if (hasHandledTerminalResultRef.current) {
      return;
    }

    hasHandledTerminalResultRef.current = true;
    clearInterval(timerRef.current);

    if (nafathSuccess) {
      dispatch(SetToast(t('Verification.SuccessMsg1'), 'success'));
    } else {
      const errorMessage = getErrorMessage(errorCode);
      dispatch(SetToast(errorMessage, 'danger'));
    }

    if (purpose === PURPOSE.UPGRADE_TIER) {
      try {
        if (nafathSuccess) {
          analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
            steps: FIREBASE_REGISTRATION_FLOW.STEPS.NAFATH.SUCCESS,
          });
        } else {
          analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
            steps: FIREBASE_REGISTRATION_FLOW.STEPS.NAFATH.FAILED,
          });
          crashlyticsRecordError(
            errorCode
              ? new Error(errorCode)
              : new Error('NafathVerification callbackHandle Func  Failed'),
            FIREBASE_REGISTRATION_FLOW.REGISTRATION_NAFATH
          );
        }
      } catch (error) {}
    }

    const isBulkUser = Util.Functions.isBulkUser();
    const delay =
      purpose === PURPOSE.UPDATE_PHONE_NUMBER &&
      source === SOURCE.PRE_LOGIN &&
      isBulkUser
        ? 1000
        : 3000;

    _.delay(() => {
      try {
        if (purpose === PURPOSE.NAFATH_NEEDED)
          return navigation.navigate(
            PrivateRoutes.DASHBOARD.DASHBOARD as never
          );
        else if (purpose === PURPOSE.UPGRADE_TIER)
          return multiStepContext?.goToScreen(
            VerificationScreenNames.MAIN_VERIFICATION
          );
        else if (
          purpose === PURPOSE.UPDATE_PHONE_NUMBER &&
          source === SOURCE.PRE_LOGIN
        ) {
          if (isBulkUser) {
            (navigation as any).popToTop();
            return (navigation as any).navigate(
              PublicRoutes.AUTHENTICATION.REGISTRATION_DATE_OF_BIRTH
            );
          }
          return navigation.navigate(
            PrivateRoutes.CHANGE_MOBILE.Success as never
          );
        } else if (
          purpose === PURPOSE.UPDATE_PHONE_NUMBER &&
          source === SOURCE.AFTER_LOGIN
        )
          return navigation.navigate(
            PrivateRoutes.DASHBOARD.PROFILE_CHANGE_MOBILE_SUCCESS as never
          );
      } catch {
        crashlyticsRecordError(
          new Error('NafathVerification callbackHandle Func  Failed')
        );
      }
    }, delay);
  };

  const onAppStateChange = async (nextAppState: string) => {
    if (nextAppState === 'active') {
      _.delay(async () => {
        try {
          fetchConsumerDetails();
        } catch {
          crashlyticsRecordError(
            new Error('NafathVerification onAppStateChange Func  Failed')
          );
        }
      }, 3000);
    }
  };

  const initiateNafathConsumerVerification = async () => {
    try {
      setIsLoading(true);
      hasHandledTerminalResultRef.current = false;
      const response =
        await API.API_Calls.Authentication.initiateNafathConsumerVerification({
          purpose: nafathPurposeId ?? 'Id Verification',
        });
      if (response.withError === true) {
        callbackHandle(false, response.errorCode);
      } else {
        setNafathBodyRes(
          response.body || {
            transId: '',
            random: undefined,
            nafathRequestId: '',
          }
        );
      }
    } catch (e) {
      callbackHandle(false, (e as any).errorCode);
    } finally {
      setIsLoading(false);
    }
  };
  const handleButtonPress = useCallback(async () => {
    const supported = await isNafathAppInstalled();
    const url = supported ? nafathAppUri : nafathStoreUrl;
    if (typeof url === 'string') {
      await Linking.openURL(url);
    }

    // Add analytics tracking
    analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
      steps: FIREBASE_REGISTRATION_FLOW.STEPS.NAFATH.OPEN_APP,
    });
  }, []);

  const handleResendAction = useCallback(async () => {
    setNumberExpired(false);
    await initiateNafathConsumerVerification();
  }, [initiateNafathConsumerVerification]);

  const handleBack = useCallback(() => {
    if (purpose === PURPOSE.UPDATE_PHONE_NUMBER) {
      navigation.goBack();
    } else {
      multiStepContext?.goToScreen(VerificationScreenNames.MAIN_VERIFICATION);
    }
  }, [purpose, navigation, multiStepContext]);

  const handleCancel = useCallback(() => {
    handleNafathCancelAction(
      purpose ?? '',
      source,
      userDetails,
      multiStepContext,
      navigation,
      dispatch
    );
  }, [purpose, source, userDetails, multiStepContext, navigation, dispatch]);

  useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      'change',
      onAppStateChange
    );

    upgradeConsumerRules.requiresNafath &&
      analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
        steps: FIREBASE_REGISTRATION_FLOW.STEPS.NAFATH.VIEW,
      });

    return () => {
      appStateSubscription.remove();
    };
  }, []);

  useEffect(() => {
    if (!random) {
      (async () => await initiateNafathConsumerVerification())();
    }
  }, []);

  useEffect(() => {
    checkNafatch();
  }, [userDetails, mobileChangedSuccess]);

  useEffect(() => {
    eventRef.current = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.Nafath_Success,
      (res) => {
        try {
          const action = res !== 'nafath-id-verification-reject';
          callbackHandle(action);
          fetchConsumerDetails();
        } catch {
          crashlyticsRecordError(
            new Error('NafathVerification Notification Failed')
          );
        }
      }
    );
    return () => {
      eventRef.current?.remove();
    };
  }, []);

  useEffect(() => {
    if (nafathBodyRes?.random || random) {
      hasHandledTerminalResultRef.current = false;
      setNumberExpired(false);
      timeAttepts.current = 6;
      counter.current = 1;
      timerRef.current = setInterval(() => {
        if (counter.current % 30 === 0) {
          fetchConsumerDetails();
          timeAttepts.current -= 1;
          if (timeAttepts.current <= 0) {
            clearInterval(timerRef.current);
            checkNafatch(true, 'timeout');
            setNumberExpired(true);
          }
        }
        counter.current += 1;
      }, 1000);
    }

    return () => {
      clearInterval(timerRef.current);
    };
  }, [nafathBodyRes?.random, random]);

  return {
    isNumberExpired,
    isLoading,
    nafathBodyRes,
    random: random,
    handleButtonPress,
    stepsContents,
    handleResendAction,
    handleBack,
    handleCancel,
    upgradeConsumerRules,
  };
};
