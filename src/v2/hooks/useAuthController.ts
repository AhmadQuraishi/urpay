import { CommonActions, useNavigation } from '@react-navigation/native';
import _ from 'lodash';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { initTheme } from 'src/Theme/util';
import API from 'src/api';
import { fetchOrCache } from 'src/api/utils/fetchOrCache';
import i18n from 'src/i18next/i18n';
import {
  LOGIN_STATUS,
  SetLoginStatus,
  SetToast,
  setUserUpgradeConsumerRules,
} from 'src/redux/redux.actions';
import { PrivateRoutes, PublicRoutes } from 'src/v2/routes/RoutesList';
import { Util } from 'src/util';
import AppContext, { LOGIN_DATA, LOGIN_DOB, UPGRADE_RULES } from 'src/util/AppContext';
import { getLoginStatus, getUserConsumerId } from 'urpay/redux/redux.selectors';
import { RootReducer } from '../../../App';
import { isAbsherEligible } from 'src/v2/features/verification/utils/handleNafathPurpose';

export const useAuthController = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const loginStatus = useSelector(getLoginStatus);
  const consumerId = useSelector(getUserConsumerId);

  const login = async () => {
    if (loginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
      await API.invalidatePostUrls();
      await Util.SharedProcess.GetConsumerDetails(consumerId, true);
      await dispatch(SetLoginStatus(null));
      await dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    } else {
      const loginResponse = RootReducer.getState().LoginData || {};
      await Util.SharedProcess.LoginProcess({
        passcode: loginResponse?.passcode || '',
        lang: i18n.language,
        loginResponse,
      });
      await dispatch(SetLoginStatus(null));
      await dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }

  };

  const hasRejectedRequests = async (): Promise<boolean> => {
    try {
      const familyRequests = await API.API_Calls.FamilyRequest.getFamilyRequests({
        limit: 1,
        offset: 0,
        requestUserRole: 'REQUESTER',
        status: 'REJECTED',
        invalidateCache: true,
      });

      if (familyRequests.withError) {
        return false;
      }

      const familyLinkingRequest = familyRequests.familyRequests.find(
        ({ type }) => ['LINK_TO_FAMILY', 'MOBILE_CHANGE'].includes(type)
      );

      return !!familyLinkingRequest
    } catch (err) {
      console.error('Error fetching rejected family requests:', err);
      return false;
    }
  };


  const navigationAction = async (
    fromReg?: boolean,
    DOB_Rules?: any,
    pendingRequest?: any,
    absherSkipped: boolean = false
  ) => {
    try {
      setLoading(true);
      // const response =
      //   DOB_Rules ??
      //   (await fetchOrCache(
      //     () => API.API_Calls.ConsumerMng.upgradeConsumerRules(),
      //     UPGRADE_RULES
      //   ));
      const response =
        DOB_Rules ??
        await API.API_Calls.ConsumerMng.upgradeConsumerRules();
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        const rules = response.body;
        dispatch(setUserUpgradeConsumerRules(rules));
        initTheme();
        const requiresKYC = Util.Functions.isKYCRequired(
          rules?.kycRequiredReason
        );

        setLoading(false);
        const {
          dateOfBirth,
          dateOfBirthHijri,
          unverifiedDateOfBirth,
          unverifiedDateOfBirthHijri,
        } = AppContext.get(LOGIN_DOB) || {};

        // Check if the user is a prospect with a different mobile number
        if (rules?.isVerifiedByProspect && rules?.mobileNumber) {
          navigation.navigate(
            PublicRoutes.AUTHENTICATION
              .REGISTRATION_PROSPECT_MOBILE_PENDING as never
          );
          return;
        }

        if (rules?.hasPendingLinkToFamilyRequest ||
          rules?.hasPendingMobileChangeRequest ||
          (rules?.requiresParentVerification && (await hasRejectedRequests()))) {
          navigation.navigate(
            PublicRoutes.AUTHENTICATION
              .APPROVAL_PENDING as never
          );
          return;
        }

        // if (rules?.requiresParentVerification) {
        //         const request = await rejectedFamilyRequest();
        //         if (request) {
        //           AppContext.put('t', t);
        //           const loginData = AppContext.get(LOGIN_DATA, true);
        //           if (
        //             request.lastUpdateReason !== '2' ||
        //             request.mobileNumber === loginData?.mobile
        //           )
        //             navigation.navigate(
        //               PublicRoutes.AUTHENTICATION.KidRejectionResult,
        //               {item: request}
        //             );
        //           // else navigation.navigate(PublicRoutes.AUTHENTICATION.VerifyScreen);
        //           return;
        //         }
        //       }

        // Reset theme after the registration process, it is temporary solution

        if (
          (rules?.isVerifiedByProspect && !requiresKYC) ||
          (rules?.hasPendingLinkToFamilyRequest &&
            (!rules?.kycRequiredReason ||
              rules?.kycRequiredReason === 'KYCNeverFilled'))
        ) {

          await login();
        } else if (rules?.requiresParentVerification || rules?.requiresNafath) {

          //  navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD as never);
          // return;
          // Navigate to DOB screen if only one condition is true
          const navigateToDOB =
            rules?.requiresParentVerification !== rules?.requiresNafath &&
            !fromReg &&
            !DOB_Rules &&
            (!dateOfBirth || !dateOfBirthHijri);
          if (navigateToDOB) {
            navigation.navigate(
              PublicRoutes.AUTHENTICATION.REGISTRATION_DATE_OF_BIRTH,
              {
                unverifiedDateOfBirth,
                unverifiedDateOfBirthHijri,
              }
            );
          } else {
            const nextScreen = rules?.requiresParentVerification
              ? PublicRoutes.AUTHENTICATION.VerifyScreen
              : PublicRoutes.AUTHENTICATION.MultiStepVerifications;
            navigation.reset({
              index: 0,
              routes: [
                {
                  name: nextScreen as never
                }
              ]
            });
          }
        } else if (rules?.requiresTahakook) {

          navigation.reset({
            index: 0,
            routes: [
              {
                name: PublicRoutes.AUTHENTICATION.MultiStepVerifications as never
              }
            ]
          });

        } else if (
          isAbsherEligible(rules) &&
          (fromReg || rules?.isDigitalIdGracePeriodExpired) &&
          !absherSkipped
        ) {
          navigation.reset({
            index: 0,
            routes: [
              {
                name: PrivateRoutes.ABSHER.CONSENT,
                params: {
                  onSuccess: (skipped: boolean) =>
                    navigationAction(fromReg, DOB_Rules, pendingRequest, skipped),
                }
              }
            ]
          });
        } else if (requiresKYC) {
          const loginResponse = RootReducer.getState().LoginData;

          const isFamilyTier =
            [
              Util.Constants.TIERS_LIST.FAMILY,
              Util.Constants.TIERS_LIST.ARB,
            ].includes(loginResponse?.body?.wallets?.[0]?.tier) ||
            rules?.isVerifiedByProspect;

          if (isFamilyTier) {
            navigation.reset({
              index: 0,
              routes: [
                {
                  name: PublicRoutes.AUTHENTICATION.KID_PROFILE_KYC,
                  // name: PrivateRoutes.FAMILY_ROUTES.CHILD_VERIFICATION
                }
              ]
            });
            return;
          }

          navigation.reset({
            index: 0,
            routes: [
              {
                name: PublicRoutes.AUTHENTICATION.KYC,
              }
            ]
          });
          // Navigate to KYC screen if KYC is required
        } else {

          // Perform login process if no special requirements
          await login();
        }
      }
    } catch (err: any) {

      const currentRoot = AppContext.getCurrentRoute();
      if (
        currentRoot === PublicRoutes.AUTHENTICATION.QUICK_LOGIN_CAMERA ||
        !currentRoot
      ) {
        navigation.reset({
          index: 0,
          routes: [
            {
              name: PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE,
            }
          ]
        });
      }

      dispatch(SetToast(API.getErrorMessage(err?.errorCode), 'danger', true));
    } finally {
      _.delay(() => setLoading(false), 500);
    }
  };
  return {
    navigationAction,
    navigationProcess: loading,
  };
};
