/**
 * Controller for IVR Screen
 */

import { StackActions } from '@react-navigation/core';
import { t } from 'i18next';
import { useCallback, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { beneficiaryService } from 'src/v2/features/transfers/business';
import { useNavigation } from '@react-navigation/native';
import { useMultiStepFlow } from 'src/v2/components/templates/screens/screenWithMultiSteps';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { TransferJourneyMode } from 'src/v2/features/transfers/features/internationalTransfer/types';
import { INTERNATIONAL_BENEFICIARY_CHANGE_EVENT } from 'src/v2/features/transfers/constants';
import AppContext from 'urpay/utils/AppContext';
import BeneficiaryContextFlow from '../../../../context';
import { BeneficiaryScreens } from '../../../../types';
import { TransferJourney } from 'src/v2/features/transfers/business/constants';
import { useIVRCallMeAgain } from '../../../../hooks/useIVRCallMeAgain';
import { BENEFICIARIES_TYPE } from '../../../../util/constant';
import { IReSendCodeReviewProps } from 'src/v2/components/molecules/resendCodeReview';

export const useController = () => {
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const {callMeAgain, isCheckingIVRAttemptEligibility, onExpired, isExpired} =
    useIVRCallMeAgain();
  const journeyTransferMode =
    multiStepFlow?.states?.journeyType ==
    TransferJourney.GLOBAL_WALLET_ADD_BENEFICIARY
      ? TransferJourneyMode.GLOBAL_WALLET
      : TransferJourneyMode.TRANSFER;
  const beneficiaryId = multiStepFlow?.states?.beneficiaryId;
  const bulkId = multiStepFlow?.states?.bulkId;
  const requestId = multiStepFlow?.states?.requestId;
  const wallet = multiStepFlow?.states?.globalWallet;

  const handleIVRComplete = useCallback(async () => {
    // Notify listeners that beneficiary was created
    AppContext.put(
      INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
      beneficiaryId,
      false,
      true
    );

    // Replace the beneficiary creation stack with transfer screen
    // IVR is nested 2 levels deep (IVR → AddInternationalBeneficiary → Beneficiary navigator)
    // @ts-ignore
    navigation
      .getParent()
      ?.getParent()
      ?.dispatch(
        StackActions.replace(PrivateRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
          beneficiaryId,
          journeyMode: journeyTransferMode,
          globalWallet: wallet,
          selectedMtoId: wallet?.mtoType,
        })
      );
  }, [navigation, beneficiaryId,journeyTransferMode,wallet]);

  const popScreen = useCallback(() => {
    // Reset navigation stack to ALL beneficiaries screen to exit the flow
    // This clears all previous screens from the stack
    if (navigation.getParent) {
      navigation.getParent()?.goBack();
    } else {
      navigation.reset({
        index: 0,
        // @ts-ignore
        routes: [{ name: BeneficiaryScreens.ALL }],
      });
    }
  }, [navigation]);

  const onFailed = useCallback(() => {
    dispatch(SetToast(t('beneficiaries.messages.11'), 'danger'));
    // Reset navigation stack to ALL beneficiaries screen
    // @ts-ignore
    if (navigation.getParent) {
      navigation.getParent()?.goBack();
    } else {
      navigation.reset({
        index: 0,
        // @ts-ignore
        routes: [{ name: BeneficiaryScreens.ALL }],
      });
    }
  }, [dispatch, navigation]);

  const handleCallMeAgain = useCallback(
    () =>
      callMeAgain({
        beneficiaryId,
        beneficiaryType: BENEFICIARIES_TYPE.INTERNATIONAL,
        beneficiaryDetails: multiStepFlow?.states?.validationPayload?.beneficiary,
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
      const response = await beneficiaryService.getBeneficiaryDetails(
        beneficiaryId,
        true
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
        navigation.replace(PrivateRoutes.REMITTANCE.AMLOCK_FROM, {
          beneficiaryId,
        });
        break;
      case 'ACTIVE':
        dispatch(SetToast(t('beneficiaries.messages.44'), 'success'));
        handleIVRComplete();
        break;
      case 'UNDERREVIEW':
        dispatch(
          SetToast(t('beneficiaries.messages.underReviewMsg'), 'success')
        );
        popScreen();
        break;
      case 'PENDING':
        // Keep waiting
        break;
      default:
        popScreen();
    }
  }, [
    beneficiaryId,
    getBeneficiaryStatus,
    handleIVRComplete,
    popScreen,
    dispatch,
  ]);

  return {
    onSuccess: IVRReceivedNotificationAction,
    bulkId,
    requestId,
    popScreen,
    onFailed,
    onExpired,
    resendCodeProps,
  };
};

export default useController;
