import API from 'urpay/api';
import {
  ERROR_MESSAGES,
  ID_STATUS,
  RENEWAL_CYCLES,
  UNKNOWN_ERROR,
} from './constants';
import { KidDetails, RenewalResponse, TranslationFunction } from './types';
import { Util } from 'src/util';

export const getRenewalCycleTranslations = (
  t: TranslationFunction
): Record<string, string> => ({
  [RENEWAL_CYCLES.DAILY]: t('next.day.or.tomorrow'),
  [RENEWAL_CYCLES.WEEKLY]: t('next.week'),
  [RENEWAL_CYCLES.MONTHLY]: t('next.month'),
});

export const createErrorMessage = (
  t: TranslationFunction,
  renewalCycleText: string,
  isUsedAttempt: boolean
): string => {
  const baseKey = isUsedAttempt
    ? ERROR_MESSAGES.USED_ATTEMPT
    : ERROR_MESSAGES.USED_ATTEMPT_ALT;
  return `${t(baseKey)} ${renewalCycleText}`;
};

export const getErrorMessageForStatus = (
  status: string | undefined,
  response: RenewalResponse,
  t: TranslationFunction,
  renewalCycleTranslations: Record<string, string>,
  isKidUpdate: boolean
): string | undefined => {
  switch (status) {
    case ID_STATUS.ID_NOT_RENEWED:
      return isKidUpdate
        ? ERROR_MESSAGES.KID_UPDATE_FAILED
        : ERROR_MESSAGES.ADULT_UPDATE_FAILED;

    case ID_STATUS.NOT_ALLOWED: {
      const responseBody = response.body;
      if (!responseBody) {
        return UNKNOWN_ERROR;
      }

      const remainingHours = responseBody.remainingHours;
      if (remainingHours) {
        return t('LoginReg.RenewID.Description', {
          value: remainingHours ?? 24,
        });
      }

      const renewalCycle = responseBody.renewalAttemptsCycle;
      const renewalCycleText = renewalCycle
        ? renewalCycleTranslations[String(renewalCycle)] || ''
        : '';
      const isUsedAttempt = responseBody.remainingAttempts === 0;
      return createErrorMessage(t, renewalCycleText, isUsedAttempt);
    }

    default:
      return API.getErrorMessage(response.errorCode)?.message;
  }
};

/**
 * Kids renew through their own endpoint, keyed by the family member's consumer
 * id; the signed-in user renews through the plain one.
 */
export const executeIdRenewal = async (
  kidDetails?: KidDetails,
  tierCode?: string
): Promise<RenewalResponse> => {
  if (tierCode === Util.Constants.TIER_CODES.VISITOR) {
    try {
      const response =
        await API.API_Calls.ConsumerMng.executeVisitorIdRenewal();
      if (response.withError) {
        throw response;
      }
      return {
        ...response,
        body: {
          ...(response.body || {}),
          idStatus: ID_STATUS.ID_RENEWED,
        },
      };
    } catch (e: any) {
      if (['E700122', 'E700121'].includes(e?.errorCode)) {
        return {
          ...(e || {}),
          withError: false,
          body: {
            ...(e.body || {}),
            idStatus:
              e?.errorCode === 'E700121'
                ? ID_STATUS.ID_NOT_RENEWED
                : ID_STATUS.NOT_ALLOWED,
          },
        };
      }
      return e;
    }
  }
  if (kidDetails) {
    return API.API_Calls.ConsumerMng.executeConsumerKidIdRenewal({
      familyMemberConsumerId: kidDetails.consumerId,
    });
  }
  return API.API_Calls.ConsumerMng.executeConsumerIdRenewal({});
};
