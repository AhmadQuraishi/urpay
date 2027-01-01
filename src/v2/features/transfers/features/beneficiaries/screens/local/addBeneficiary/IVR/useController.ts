import {StackActions} from '@react-navigation/core';
import {t} from 'i18next';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {DeviceEventEmitter} from 'react-native';
import {Align, TextSize} from 'src/v2/components/atoms/text';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import {useNavigation} from '@react-navigation/native';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import BeneficiaryContextFlow from '../../../../context';
import {BeneficiaryScreens} from '../../../../types';
import AppContext from 'urpay/utils/AppContext';
import {LOCAL_BENEFICIARY_CHANGE_EVENT} from 'src/v2/features/transfers/constants';
import api from 'urpay/api';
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

  const subTitle = useMemo(
    () => ({
      label: {key: 'neopLocal.Call.Description'},
      textSize: 'M' as TextSize,
      align: 'center' as Align,
    }),
    []
  );

  useEffect(() => {
    AppContext.put(LOCAL_BENEFICIARY_CHANGE_EVENT, beneficiaryId, false, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const popScreen = useCallback(() => {
    // @ts-ignore
    navigation.dispatch(StackActions.popToTop());
  }, [navigation]);

  const handleIVRComplete = useCallback(() => {
    const beneficiaryData = multiStepFlow?.states?.beneficiaryData || {};
    setTimeout(
      () => AppContext.put(LOCAL_BENEFICIARY_CHANGE_EVENT, beneficiaryId, false, true),
      3000
    );

    // Replace the beneficiary creation stack with transfer screen
    // @ts-ignore
    navigation.getParent()?.dispatch(
      StackActions.replace(PrivateRoutes.TRANSFERS.LOCAL_TRANSFER.LOCAL_TRANSFER, {
        beneficiaryId,
        beneficiaryName: beneficiaryData.fullName,
        iban: beneficiaryData.iban,
        bankName: beneficiaryData.bankName,
        bankCode: beneficiaryData.bankCode,
      })
    );
  }, [navigation, beneficiaryId, multiStepFlow]);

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

  const close = useCallback(() => {
    // @ts-ignore
    navigation.dispatch(StackActions.popToTop());
  }, [navigation]);

  const IVRReceivedNotificationAction = async () => {
    const beneficiaryStatus = await getBeneficiaryStatus();
    switch (beneficiaryStatus) {
      case 'MOREINFONEEDED':
        DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.BENEFICIARY_MISSING_INFO,
          beneficiaryId
        );
        close();
        break;
      case 'ACTIVE':
        dispatch(SetToast(t('beneficiaries.messages.44'), 'success'));
        handleIVRComplete();
        break;
      case 'UNDERREVIEW':
        dispatch(
          SetToast(t('beneficiaries.messages.underReviewMsg'), 'success')
        );
        close();
        break;
      case 'PENDING':
        break;
      default:
        close();
    }
  };

  const getBeneficiaryStatus = async () => {
    setLoading(true);
    try {
      const response = await api.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: beneficiaryId ?? '',
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        close();
        return;
      }
      return response.body.status;
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      close();
    }
    setLoading(false);
  };

  // React.useEffect(() => {
  //   // TODO: add condition to ivr trigger

  //   const eventListener = DeviceEventEmitter.addListener(
  //     Util.Constants.EVENTS_LIST.IVR_ACTIVIATION,
  //     IVRReceivedNotificationAction
  //   );
  //   return () => {
  //     eventListener.remove();
  //   };
  // }, []);
  return {
    beneficiaryId,
    subTitle,
    popScreen,
    onSuccess: IVRReceivedNotificationAction,
    onFailed,
    onExpired,
    resendCodeProps,
    bulkId,
    requestId,
  };
}
