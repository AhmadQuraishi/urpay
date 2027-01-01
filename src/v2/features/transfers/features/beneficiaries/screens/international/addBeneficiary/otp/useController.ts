/**
 * Controller for OTP Screen
 *
 * Handles beneficiary creation after OTP verification.
 */

import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { useMultiStepFlow } from 'src/v2/components/templates/screens/screenWithMultiSteps';
import BeneficiaryContextFlow from '../../../../context';
import { BeneficiaryScreens } from '../../../../types';
import { beneficiaryService, mtoFactory } from 'src/v2/features/transfers/business';
import API from 'urpay/api';

export const useController = () => {
  const dispatch = useDispatch();
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const [loading, setLoading] = useState(false);

  const handleOTPComplete = useCallback(async () => {
    // OTP is verified, now create the beneficiary
    let validationPayload = multiStepFlow?.states?.validationPayload;



    if (!validationPayload) {
      dispatch(SetToast('Validation payload is missing', 'danger'));
      return;
    }

    const activeMto = Object.keys(validationPayload.moneyTransferOperators ?? {})[0] || 'MoneyGram';
    const adapter = mtoFactory.getAdapter(activeMto);
    validationPayload = adapter.mapBeneficiaryCreationExecutionFields(validationPayload!) as typeof validationPayload;

    setLoading(true);
    try {

      // Create beneficiary using service (wraps Beneficiaries API)
      const response =
        await beneficiaryService.createBeneficiary(validationPayload);

      if (response?.withError) {
        dispatch(
          SetToast(
            API.getErrorMessage(response.errorCode) ||
            'Failed to create beneficiary',
            'danger'
          )
        );
        return;
      }

      // Store beneficiary ID in context
      if (multiStepFlow?.states?.setState) {
        multiStepFlow.states.setState((prev) => ({
          ...prev,
          beneficiaryId: response.body?.id,
          bulkId: response.body?.bulkId,
          requestId: response.body?.requestId,
          status: response.body?.status,
          isCreateFlow: true,
        }));
      }

      // Navigate to IVR screen
      multiStepFlow?.goToScreen(BeneficiaryScreens.INTERNATIONAL_IVR);
    } catch (error: any) {
      dispatch(
        SetToast(
          API.getErrorMessage(error.errorCode) || error.message || 'Something went wrong',
          'danger'
        )
      );
    } finally {
      setLoading(false);
    }
  }, [multiStepFlow, dispatch]);

  return {
    handleOTPComplete,
    loading,
  };
};

export default useController;
