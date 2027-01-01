import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import {
  useIVRAttemptEligibility,
  IVRAttemptBeneficiaryType,
} from './useIVRAttemptEligibility';

type CallMeAgainParams = {
  beneficiaryId?: string;
  beneficiaryType: IVRAttemptBeneficiaryType;
  beneficiaryDetails: any;
  multiStepFlow: {states?: {setState?: (updater: (prev: any) => any) => void}} | null;
};

export const useIVRCallMeAgain = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const {checkIVRAttemptEligibility, isCheckingIVRAttemptEligibility} =
    useIVRAttemptEligibility();
  const [isExpired, setIsExpired] = useState(false);

  const callMeAgain = useCallback(
    async ({
      beneficiaryId,
      beneficiaryType,
      beneficiaryDetails,
      multiStepFlow,
    }: CallMeAgainParams) => {
      if (!beneficiaryId) {
        return;
      }
      const eligibility = await checkIVRAttemptEligibility({
        beneficiaryId,
        beneficiaryType,
        beneficiaryDetails,
      });
      if (!eligibility?.requestId) {
        return;
      }
      setIsExpired(false);
      multiStepFlow?.states?.setState?.((prev) => ({
        ...prev,
        requestId: eligibility.requestId,
      }));
    },
    [checkIVRAttemptEligibility]
  );

  const onExpired = useCallback(() => {
    dispatch(
      SetToast(
        t(`IVR.Transfer.${Util.Constants.IVR_CALL_STATUSES.IVR_EXPIRED}`),
        'danger'
      )
    );
    setIsExpired(true);
  }, [dispatch, t]);

  return {callMeAgain, isCheckingIVRAttemptEligibility, onExpired, isExpired};
};

export default useIVRCallMeAgain;
