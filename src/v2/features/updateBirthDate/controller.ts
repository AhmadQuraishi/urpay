import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useRoute } from '@react-navigation/native';

import API from 'urpay/api';
import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import {
  getUserConsumerId,
  getUserDetails,
  getUserTierCode,
} from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils';
import { useCheckFamily } from 'src/hooks/useCheckFamily';

import {
  ERROR_MESSAGES,
  FLOW_STEPS,
  ID_STATUS,
  SUCCESS_MESSAGES,
  UNKNOWN_ERROR,
} from './constants';
import {
  executeIdRenewal,
  getErrorMessageForStatus,
  getRenewalCycleTranslations,
} from './utils';
import { RenewalResponse, UpdateBirthDateRouteParams } from './types';

const useController = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { updateFamilyMembers } = useCheckFamily();
  const route = useRoute();

  const userDetails = useSelector(getUserDetails);
  const userConsumerId: string = useSelector(getUserConsumerId);
  const tierCode = useSelector(getUserTierCode);

  const { kidDetails } = (route.params || {}) as UpdateBirthDateRouteParams;

  // A kid renewal is driven by the parent on the child's behalf, so it renews a
  // different consumer and refreshes the family list afterwards.
  const isKidUpdate = Boolean(kidDetails);
  const { isIdRenewalEnabled } = kidDetails || userDetails || {};

  const [activeStep, setActiveStep] = useState<number>(FLOW_STEPS.LOADING);
  const [error, setError] = useState<string>('');

  // Hide the bottom tabs for the duration of the flow.
  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, [dispatch]);

  const renewalCycleTranslations = useMemo(
    () => getRenewalCycleTranslations(t),
    [t]
  );

  const goToError = useCallback((message?: string) => {
    setError(message || UNKNOWN_ERROR);
    setActiveStep(FLOW_STEPS.ERROR);
  }, []);

  const handleApiError = useCallback(
    (response: RenewalResponse) => {
      goToError(API.getErrorMessage(response?.errorCode, response)?.message);
    },
    [goToError]
  );

  const handleSuccessResponse = useCallback(async () => {
    if (!isKidUpdate) {
      setActiveStep(FLOW_STEPS.SUCCESS);
      return;
    }
    try {
      await updateFamilyMembers();
      setActiveStep(FLOW_STEPS.SUCCESS);
    } catch (e: any) {
      handleApiError(e);
    }
  }, [isKidUpdate, updateFamilyMembers, handleApiError]);

  const handleErrorResponse = useCallback(
    (response: RenewalResponse) => {
      goToError(
        getErrorMessageForStatus(
          response.body?.idStatus,
          response,
          t,
          renewalCycleTranslations,
          isKidUpdate
        )
      );
    },
    [t, renewalCycleTranslations, isKidUpdate, goToError]
  );

  const processApiResponse = useCallback(
    async (response: RenewalResponse) => {
      if (response.withError) {
        handleApiError(response);
        return;
      }

      switch (response.body?.idStatus) {
        case ID_STATUS.ID_RENEWED:
          await handleSuccessResponse();
          break;
        case ID_STATUS.ID_NOT_RENEWED:
        case ID_STATUS.NOT_ALLOWED:
          handleErrorResponse(response);
          break;
        default:
          handleApiError(response);
      }
    },
    [handleApiError, handleSuccessResponse, handleErrorResponse]
  );

  // Kicked off by the loading view once it mounts.
  const handleSubmit = useCallback(async () => {
    if (!isIdRenewalEnabled) {
      goToError(ERROR_MESSAGES.RENEWAL_NOT_ENABLED);
      return;
    }

    try {
      await processApiResponse(await executeIdRenewal(kidDetails, tierCode));
    } catch (e: any) {
      handleApiError(e);
    }
  }, [
    tierCode,
    isIdRenewalEnabled,
    kidDetails,
    goToError,
    processApiResponse,
    handleApiError,
  ]);

  // Pull the refreshed ID details once the renewal has gone through. Bypass the
  // cache so the cleared `isIdExpired` flag lands in Redux; otherwise the
  // dashboard keeps re-triggering the expired-ID flow on Top Up/Transfer/More.
  const handleSuccess = useCallback(async () => {
    try {
      await Util.SharedProcess.GetConsumerDetails(userConsumerId, true, true);
    } catch (e) {
      console.error('GetConsumerDetails error:', e);
    }
  }, [userConsumerId]);

  const successMessage = useMemo(
    () =>
      isKidUpdate
        ? SUCCESS_MESSAGES.KID_RENEWAL
        : SUCCESS_MESSAGES.ADULT_RENEWAL,
    [isKidUpdate]
  );

  return {
    activeStep,
    error,
    successMessage,
    handleSubmit,
    handleSuccess,
  };
};

export default useController;
