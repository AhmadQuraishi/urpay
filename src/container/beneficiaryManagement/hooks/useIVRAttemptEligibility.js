import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import API from '../../../api';
import {ERROR_CODES} from 'src/constants/errorCodes';
import {mapBeneficiaryTypeForConfirm} from 'src/components/IVRRemittance/constants';

const resolveBeneficiaryName = (details) =>
  details?.accountHolderName ||
  details?.fullName ||
  [details?.firstName, details?.middleName, details?.lastName]
    .filter(Boolean)
    .join(' ') ||
  '';

const resolveRequestId = (response) =>
  response?.requestId ?? response?.body?.requestId ?? null;

const loadBeneficiaryDetails = async (beneficiaryId) => {
  const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
    beneficiaryId,
    invalidateCache: true,
  });

  if (response.withError === true) {
    throw response;
  }

  return response.body;
};

const confirmBeneficiaryForIVR = async ({
  userMobile,
  beneficiaryId,
  beneficiaryType,
  beneficiaryDetails,
}) => {
  const details =
    beneficiaryDetails ?? (await loadBeneficiaryDetails(beneficiaryId));

  if (!details) {
    throw new Error('Beneficiary details not found');
  }

  return API.API_Calls.Beneficiaries.ConfirmBeneficiary({
    customerMobileNumber: userMobile,
    beneficiaryID: beneficiaryId,
    beneficiaryAccount: details.iban ?? '',
    beneficiaryType: mapBeneficiaryTypeForConfirm(beneficiaryType),
    beneficiaryName: resolveBeneficiaryName(details),
  });
};

/**
 * Runs `ConfirmBeneficiary` before opening IVR (activate / verify flows).
 * @returns `{{ requestId: string }}` on success, `null` if blocked or failed.
 */
const useIVRAttemptEligibility = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userMobile = useSelector(getUserMobile);
  const [isCheckingIVRAttemptEligibility, setIsCheckingIVRAttemptEligibility] =
    useState(false);

  const checkIVRAttemptEligibility = useCallback(
    async ({beneficiaryId, beneficiaryType, beneficiaryDetails}) => {
      if (!beneficiaryId || !userMobile) {
        return null;
      }

      setIsCheckingIVRAttemptEligibility(true);
      try {
        const response = await confirmBeneficiaryForIVR({
          userMobile,
          beneficiaryId,
          beneficiaryType,
          beneficiaryDetails,
        });

        if (response.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger')
          );
          return null;
        }

        const requestId = resolveRequestId(response);
        if (!requestId) {
          dispatch(SetToast(API.getErrorMessage('E030056'), 'danger'));
          return null;
        }

        return {requestId};
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        return null;
      } finally {
        setIsCheckingIVRAttemptEligibility(false);
      }
    },
    [dispatch, t, userMobile]
  );

  return {checkIVRAttemptEligibility, isCheckingIVRAttemptEligibility};
};

export default useIVRAttemptEligibility;
