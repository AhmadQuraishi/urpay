import {t} from 'i18next';
import {useCallback, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {beneficiaryService} from 'src/v2/features/transfers/business';
import {useNavigation} from '@react-navigation/native';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {INTERNATIONAL_BENEFICIARY_CHANGE_EVENT} from 'src/v2/features/transfers/constants';
import AppContext from 'urpay/utils/AppContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import BeneficiaryContextFlow from '../../../../context';
import {useIVRCallMeAgain} from '../../../../hooks/useIVRCallMeAgain';
import {BeneficiaryScreens} from '../../../../types';
import {BENEFICIARIES_TYPE} from '../../../../util/constant';
import {IReSendCodeReviewProps} from 'src/v2/components/molecules/resendCodeReview';
import {TransferJourneyMode} from 'src/v2/features/transfers/features/internationalTransfer/types';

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
  const journeyMode = multiStepFlow?.states?.beneficiaryData?.journeyMode;

  const ivrRoutingConfig = useMemo<
    Partial<
      Record<
        TransferJourneyMode,
        {routes?: {name: string; params?: object}[]; goBack?: boolean}
      >
    >
  >(
    () => ({
      [TransferJourneyMode.TRANSFER]: {
        routes: [
          {
            name: BeneficiaryScreens.ALL,
            params: {initialFilter: BENEFICIARIES_TYPE.INTERNATIONAL},
          },
        ],
      },
      [TransferJourneyMode.GLOBAL_WALLET]: {
        routes: [
          {
            name: BeneficiaryScreens.ALL,
            params: {initialFilter: BENEFICIARIES_TYPE.GLOBAL_WALLET},
          },
        ],
      },
      [TransferJourneyMode.GLOBAL_WALLET_SERVICE]: {goBack: true},
    }),
    [],
  );

  const popScreen = useCallback(() => {
    const routeConfig =
      ivrRoutingConfig[journeyMode as TransferJourneyMode] ||
      ivrRoutingConfig[TransferJourneyMode.TRANSFER]!;
    if (routeConfig?.goBack) {
      navigation.getParent()?.goBack();
      return;
    }
    navigation.reset({
      index: routeConfig.routes!.length - 1,
      routes: routeConfig.routes,
    } as any);
  }, [navigation, journeyMode, ivrRoutingConfig]);


  const onSuccess = useCallback(() => {
    AppContext.put(INTERNATIONAL_BENEFICIARY_CHANGE_EVENT, beneficiaryId, false, true);
    popScreen();
  }, [popScreen, beneficiaryId]);

  const onFailed = useCallback(() => {
    dispatch(SetToast(t('beneficiaries.messages.11'), 'danger'));
    popScreen();
  }, [dispatch, popScreen]);

  const handleCallMeAgain = useCallback(
    () =>
      callMeAgain({
        beneficiaryId,
        beneficiaryType: BENEFICIARIES_TYPE.INTERNATIONAL,
        beneficiaryDetails: multiStepFlow?.states?.beneficiaryData || {},
        multiStepFlow,
      }),
    [beneficiaryId, multiStepFlow, callMeAgain],
  );

  const resendCodeProps: IReSendCodeReviewProps = useMemo(
    () => ({
      timer: isExpired ? undefined : 180,
      label: {key: 'IVR.Transfer.Hint'},
      buttonLabel: {key: 'IVR.Transfer.Button'},
      onPress: handleCallMeAgain,
      loading: isCheckingIVRAttemptEligibility,
    }),
    [handleCallMeAgain, isCheckingIVRAttemptEligibility, isExpired],
  );

  const getBeneficiaryStatus = useCallback(async () => {
    if (!beneficiaryId) {
      return;
    }

    setLoading(true);
    try {
      const response = await beneficiaryService.getBeneficiaryDetails(
        beneficiaryId,
        true,
      );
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
        // @ts-ignore
        navigation.replace(PrivateRoutes.REMITTANCE.AMLOCK_FROM, {beneficiaryId});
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
  }, [beneficiaryId, getBeneficiaryStatus, onSuccess, popScreen, dispatch, navigation]);

  return {
    beneficiaryId,
    bulkId,
    requestId,
    loading,
    onSuccess: IVRReceivedNotificationAction,
    onFailed,
    onExpired,
    resendCodeProps,
    popScreen,
  };
}
