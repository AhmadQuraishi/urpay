import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors/userDetails.selector';

export type IVRAttemptBeneficiaryType = 'LOCAL' | 'INTERNATIONAL';

type CheckIVRAttemptEligibilityParams = {
  beneficiaryId: string;
  beneficiaryType: IVRAttemptBeneficiaryType;
  beneficiaryDetails: any;
  /**
   * Error codes that should NOT block or toast — caller proceeds anyway
   * (with whatever `requestId` came back, possibly none). Matches old
   * international behavior for `E200917` ("already has a pending confirm").
   */
  passthroughErrorCodes?: string[];
};

const resolveBeneficiaryName = (details: any) =>
  details?.accountHolderName ||
  details?.fullName ||
  [details?.firstName, details?.middleName, details?.lastName]
    .filter(Boolean)
    .join(' ') ||
  '';

/**
 * Runs `ConfirmBeneficiary` before opening the IVR activation screen.
 * V2 port of `src/container/beneficiaryManagement/hooks/useIVRAttemptEligibility.js`.
 * @returns `{requestId}` on success, `null` if blocked or failed.
 */
export const useIVRAttemptEligibility = () => {
  const dispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const [isCheckingIVRAttemptEligibility, setIsCheckingIVRAttemptEligibility] =
    useState(false);

  const checkIVRAttemptEligibility = useCallback(
    async ({
      beneficiaryId,
      beneficiaryType,
      beneficiaryDetails,
      passthroughErrorCodes,
    }: CheckIVRAttemptEligibilityParams): Promise<{requestId?: string} | null> => {
      if (!beneficiaryId || !userMobile) {
        return null;
      }

      setIsCheckingIVRAttemptEligibility(true);
      try {
        const response = await API.API_Calls.Beneficiaries.ConfirmBeneficiary({
          customerMobileNumber: userMobile,
          beneficiaryID: beneficiaryId,
          beneficiaryAccount: beneficiaryDetails?.iban ?? '',
          beneficiaryType:
            beneficiaryType === 'LOCAL' ? 'LocalBeneficiary' : 'INTERNATIONAL',
          beneficiaryName: resolveBeneficiaryName(beneficiaryDetails),
        } as any);

        if (response.withError === true) {
          if (passthroughErrorCodes?.includes(response.errorCode)) {
            return {requestId: response?.body?.requestId};
          }
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger')
          );
          return null;
        }

        const requestId = response?.body?.requestId;
        if (!requestId) {
          dispatch(SetToast(API.getErrorMessage('E030056'), 'danger'));
          return null;
        }

        return {requestId};
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        return null;
      } finally {
        setIsCheckingIVRAttemptEligibility(false);
      }
    },
    [dispatch, userMobile]
  );

  return {checkIVRAttemptEligibility, isCheckingIVRAttemptEligibility};
};

export default useIVRAttemptEligibility;
