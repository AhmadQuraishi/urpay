import {crashlyticsRecordError, Util} from 'urpay/utils';
import {nafathPurpose, nafathSource} from '../constants';
import {PrivateRoutes, PublicRoutes} from 'src/v2/routes/RoutesList';
import AppContext, {NEW_MOBILE_NUMBER} from 'urpay/utils/AppContext';
import {IGetNafathRequestStatusTypeResType} from '../api/verification.types';
import {MultiStepFlowContextType} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {VerificationScreenNames, IVerificationStates} from '../types';

export const isAbsherEligible = (rules): boolean => {
  if (rules?.requiresDigitalIdVerification) {
    return true;
  }

  return false;
};

export const handleNafathPurpose = async (
  purpose: string | void,
  source: string | void | null,
  nafathStatus: IGetNafathRequestStatusTypeResType['nafathRequestStatus'],
  userConsumerId: string,
  multiStepContext: MultiStepFlowContextType<
    VerificationScreenNames,
    IVerificationStates
  >,
  navigation: any,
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
        return navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD as never);
      }

      case nafathPurpose.UPGRADE_TIER: {
        if (nafathSuccess) {
          const response = await Util.SharedProcess.getUpgradeConsumerRules();
          await Util.SharedProcess.GetConsumerDetails(userConsumerId);
          const requiresKYC = Util.Functions.isKYCRequired(
            response?.kycRequiredReason
          );
          if (isAbsherEligible(response) && !absherSkipped) {
            return navigation.navigate(PrivateRoutes.ABSHER.CONSENT as never, {
              onSuccess: async (skipped: boolean) =>
                await handleNafathPurpose(
                  purpose,
                  source,
                  nafathStatus,
                  userConsumerId,
                  multiStepContext,
                  navigation,
                  skipped
                ),
            });
          }
          if (requiresKYC) {
            return multiStepContext?.goToScreen(
              VerificationScreenNames.MULTI_STEP_KYC
            );
          } else {
            const hasConsent = await Util.SharedProcess.getConsentStatus();

            if (hasConsent === false) {
              return navigation.reset({
                index: 0,
                routes: [
                  {
                    name: PublicRoutes.AUTHENTICATION.TERMS_AND_CONDITIONS as never
                  }
                ]
              });
            }
            return navigation.navigate(
              PublicRoutes.AUTHENTICATION.REGISTRATION_SUCCESS as never
            );
          }
        } else if (nafathExpiredOrRejected) {
          return multiStepContext?.goToScreen(
            VerificationScreenNames.MAIN_VERIFICATION
          );
        }
        return navigation.navigate(
          PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE as never
        );
      }

      case nafathPurpose.UPDATE_PHONE_NUMBER: {
        // Bulk user logic ported from v1: src/features/verification/hooks/useNafathNavigation.js
        const isBulkUser = Util.Functions.isBulkUser();

        if (source === nafathSource.PRE_LOGIN) {
          if (nafathSuccess) {
             AppContext.put(NEW_MOBILE_NUMBER, null);
            if (isBulkUser) {
              return navigation.navigate(
                PublicRoutes.AUTHENTICATION.REGISTRATION_DATE_OF_BIRTH as never
              );
            }
            return navigation.navigate(
              PrivateRoutes.CHANGE_MOBILE.Success as never
            );
          } else if (nafathExpiredOrRejected) {
            // Navigate back to guide screen to allow user to retry
            return navigation.navigate(
              PublicRoutes.AUTHENTICATION.CHANGE_MOBILE_NAFATH_GUIDE as never
            );
          } else {
            AppContext.put(NEW_MOBILE_NUMBER, null);
            return navigation.navigate(
              PublicRoutes.AUTHENTICATION.LOGIN as never
            );
          }
        } else if (source === nafathSource.AFTER_LOGIN) {
          return navigation.navigate(
            (nafathSuccess
              ? PrivateRoutes.DASHBOARD.PROFILE_CHANGE_MOBILE_SUCCESS
              : PrivateRoutes.DASHBOARD.PROFILE) as never
          );
        }
      }

      default:
        break;
    }
  } catch (error) {
    crashlyticsRecordError(
      new Error('NafathVerification callbackHandle Func  Failed')
    );
  }
};
