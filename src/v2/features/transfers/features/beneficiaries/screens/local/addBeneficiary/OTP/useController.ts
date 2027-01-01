import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserMobile } from 'urpay/redux/redux.selectors';
 
import useSharedController from '../useController';
import { useMultiStepFlow } from 'src/v2/components/templates/screens/screenWithMultiSteps';
import BeneficiaryContextFlow from '../../../../context';
import { BeneficiaryScreens } from '../../../../types';

export default function useController() {
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const dispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const {createLocalBeneficiary} = useSharedController();

  const beneficiaryData = multiStepFlow?.states?.beneficiaryData || {};
  const {fullName = '', nickname = '', iban = ''} = beneficiaryData;

  const handleOTPComplete = useCallback(async () => {
    try {
      const createRes = await createLocalBeneficiary({
        fullName,
        nickname,
        iban,
      });
      if (!createRes?.ok) {
        dispatch(
          SetToast('Could not create beneficiary. Please try again.', 'danger')
        );
        return;
      }

      const beneficiaryId = createRes?.body?.id;
      const bulkId = createRes?.body?.bulkId;
      const requestId = createRes?.body?.requestId;

       if (multiStepFlow?.states?.setState) {
        multiStepFlow.states.setState((prev) => ({
          ...prev,
          beneficiaryId,
          bulkId,
          requestId,
          isCreateFlow: true,
        }));
      }

      multiStepFlow?.goToScreen(BeneficiaryScreens.ADD_LOCAL_BENEFICIARY_IVR);
    } catch {
      dispatch(SetToast('Something went wrong. Please try again.', 'danger'));
    }
  }, [
    createLocalBeneficiary,
    multiStepFlow,
    dispatch,
    fullName,
    iban,
    nickname,
  ]);

  return {
    params: {fullName, nickname, iban},
    handleOTPComplete,
  };
}
