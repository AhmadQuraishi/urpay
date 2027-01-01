//@flow

import {crashlyticsRecordError, Util} from 'urpay/utils/index';
import {nafathPurpose, nafathSource} from '../constants';
import {PrivateRoutes, PublicRoutes} from '../../../routes/RoutesList';
import AppContext, {NEW_MOBILE_NUMBER} from 'urpay/utils/AppContext';
import type {GetNafathRequestStatusTypeResType} from '../api/verification.types';

export const isAbsherEligible = (rules): boolean => {
  // const isEntitled =
  //   Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.ABSHER)
  //     ?.entitled === true;

  if (rules?.requiresDigitalIdVerification) {
    return true;
  }

  return false;
};

export const handleNafathPurpose = async (
  purpose: string | void,
  source: string | void | null,
  nafathStatus: GetNafathRequestStatusTypeResType['nafathRequestStatus'],
  userConsumerId: string,
  multiStepContext: any,
  navigation?: any,
  absherSkipped?: boolean
): Promise<void> => {
  try {
    const nafathSuccess = nafathStatus === 'COMPLETED';
    const nafathExpiredOrRejected = ['REJECTED', 'EXPIRED'].includes(
      nafathStatus
    );

    switch (purpose) {
      case nafathPurpose.NAFATH_NEEDED: {
        await Util.SharedProcess.GetConsumerDetails(userConsumerId);
        return Util.Functions.navigation.navigate(
          PrivateRoutes.DASHBOARD.DASHBOARD
        );
      }

      case nafathPurpose.UPGRADE_TIER: {
        if (nafathSuccess) {
          const response = await Util.SharedProcess.getUpgradeConsumerRules();
          await Util.SharedProcess.GetConsumerDetails(userConsumerId);
          const requiresKYC = Util.Functions.isKYCRequired(
            response?.kycRequiredReason
          );
          if (isAbsherEligible(response) && !absherSkipped) {
            return Util.Functions.navigation.navigate(
              PrivateRoutes.ABSHER.CONSENT,
              {
                onSuccess: async (skipped) =>
                  await handleNafathPurpose(
                    purpose,
                    source,
                    nafathStatus,
                    userConsumerId,
                    multiStepContext,
                    navigation,
                    skipped
                  ),
              }
            );
          } else if (requiresKYC) {
            return multiStepContext?.setActiveVerificationStep(1);
          } else {
            const isFromDormantOrExpiredKYC = [
              'Dormant',
              'DormantUnclaimed',
              'KYCExpired',
            ].includes(response?.kycRequiredReason);
            const hasConsent = await Util.SharedProcess.getConsentStatus();
            if (hasConsent === false) {
              navigation.popToTop();
              navigation.navigate(
                PublicRoutes.AUTHENTICATION.TERMS_AND_CONDITIONS
              );
              return;
            } else {
              return Util.Functions.navigation.navigate(
                PublicRoutes.AUTHENTICATION.REGISTRATION_SUCCESS,
                {
                  isFromDormantOrExpiredKYC,
                }
              );
            }
          }
        } else if (nafathExpiredOrRejected) {
          return multiStepContext?.setActiveVerificationStep(0);
        }
        return Util.Functions.navigation.navigate(
          PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE
        );
      }

      case nafathPurpose.UPDATE_PHONE_NUMBER: {
        if (source === nafathSource.PRE_LOGIN) {
          AppContext.put(NEW_MOBILE_NUMBER, null);
          return Util.Functions.navigation.navigate(
            nafathSuccess
              ? PrivateRoutes.CHANGE_MOBILE.Success
              : PublicRoutes.AUTHENTICATION.LOGIN
          );
        } else if (source === nafathSource.AFTER_LOGIN)
          return Util.Functions.navigation.navigate(
            nafathSuccess
              ? PrivateRoutes.DASHBOARD.PROFILE_CHANGE_MOBILE_SUCCESS
              : PrivateRoutes.DASHBOARD.PROFILE
          );
      }

      default:
        break;
    }
  } catch {
    crashlyticsRecordError(
      new Error('NafathVerification callbackHandle Func  Failed')
    );
  }
};
