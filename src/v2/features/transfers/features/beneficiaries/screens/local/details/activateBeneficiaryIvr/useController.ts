import {StackActions} from '@react-navigation/core';
import {t} from 'i18next';
import {useCallback, useMemo, useState} from 'react';
import {DeviceEventEmitter} from 'react-native';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import api from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import {useNavigation} from '@react-navigation/native';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import AppContext from 'urpay/utils/AppContext';
import {LOCAL_BENEFICIARY_CHANGE_EVENT} from 'src/v2/features/transfers/constants';
import BeneficiaryContextFlow from '../../../../context';
import {useIVRCallMeAgain} from '../../../../hooks/useIVRCallMeAgain';
import {BENEFICIARIES_TYPE} from '../../../../util/constant';
import {IReSendCodeReviewProps} from 'src/v2/components/molecules/resendCodeReview';

export default function useController() {
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const {callMeAgain, isCheckingIVRAttemptEligibility, onExpired, isExpired} =
    useIVRCallMeAgain();

  const beneficiaryId = multiStepFlow?.states?.beneficiaryId;
  const bulkId = multiStepFlow?.states?.bulkId;
  const requestId = multiStepFlow?.states?.requestId;

  const popScreen = useCallback(() => {
    // @ts-ignore
    navigation.dispatch(StackActions.popToTop());
  }, [navigation]);

  const onSuccess = useCallback(() => {
    setTimeout(
      () => AppContext.put(LOCAL_BENEFICIARY_CHANGE_EVENT, beneficiaryId, false, true),
      3000
    );
    // @ts-ignore
    navigation.dispatch(StackActions.popToTop());
  }, [navigation, beneficiaryId]);

  const onFailed = useCallback(() => {
    dispatch(SetToast(t('beneficiaries.messages.11'), 'danger'));
    // @ts-ignore
    navigation.dispatch(StackActions.popToTop());
  }, [dispatch, navigation]);

  const handleCallMeAgain = useCallback(
    () =>
      callMeAgain({
        beneficiaryId,
        beneficiaryType: BENEFICIARIES_TYPE.LOCAL_BANK,
        beneficiaryDetails: multiStepFlow?.states?.beneficiaryData || {},
        multiStepFlow,
      }),
    [beneficiaryId, multiStepFlow, callMeAgain]
  );

  const resendCodeProps: IReSendCodeReviewProps = useMemo(
    () => ({
      timer: isExpired ? undefined : 180,
      label: {key: 'IVR.Transfer.Hint'},
      buttonLabel: {key: 'IVR.Transfer.Button'},
      onPress: handleCallMeAgain,
      loading: isCheckingIVRAttemptEligibility,
    }),
    [handleCallMeAgain, isCheckingIVRAttemptEligibility, isExpired]
  );

  const getBeneficiaryStatus = useCallback(async () => {
    if (!beneficiaryId) {
      return;
    }

    setLoading(true);
    try {
      const response = await api.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: beneficiaryId ?? '',
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        popScreen();
        return;
      }
      return response.body.status;
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      popScreen();
    }
    setLoading(false);
  }, [beneficiaryId, dispatch, popScreen]);

  const IVRReceivedNotificationAction = useCallback(async () => {
    if (!beneficiaryId) {
      return;
    }

    const beneficiaryStatus = await getBeneficiaryStatus();
    switch (beneficiaryStatus) {
      case 'MOREINFONEEDED':
        DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.BENEFICIARY_MISSING_INFO,
          beneficiaryId,
        );
        popScreen();
        break;
      case 'ACTIVE':
        dispatch(SetToast(t('beneficiaries.messages.44'), 'success'));
        onSuccess();
        break;
      case 'UNDERREVIEW':
        dispatch(
          SetToast(t('beneficiaries.messages.underReviewMsg'), 'success'),
        );
        popScreen();
        break;
      case 'PENDING':
        break;
      default:
        popScreen();
    }
  }, [beneficiaryId, getBeneficiaryStatus, onSuccess, popScreen, dispatch]);

  return {
    beneficiaryId,
    bulkId,
    requestId,
    loading,
    popScreen,
    onSuccess: IVRReceivedNotificationAction,
    onFailed,
    onExpired,
    resendCodeProps,
  };
}
