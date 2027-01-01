//@flow

import { CommonActions, useNavigation } from '@react-navigation/native';
import _ from 'lodash';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { initTheme } from 'src/Theme/util';
import API from 'src/api';
import type { UpgradeConsumerRulesType } from 'src/api/consumerMng.types';
import { fetchOrCache } from 'src/api/utils/fetchOrCache';
import i18n from 'src/i18next/i18n';
import {
  LOGIN_STATUS,
  SetLoginStatus,
  SetToast,
  setUserUpgradeConsumerRules,
} from 'src/redux/redux.actions';
import { PrivateRoutes, PublicRoutes } from 'src/routes/RoutesList';
import type { ResponseWrapper } from 'src/types/utils/index.ts';
import { Util } from 'src/util';
import AppContext, { LOGIN_DATA, UPGRADE_RULES } from 'src/util/AppContext';
import { getLoginStatus, getUserConsumerId } from 'urpay/redux/redux.selectors';
import type { GetFamilyRequestItemType } from '../../../../api/family.types';
import { useFamilyTierController } from '../useFamilyTierController';
import {
  canUserLoginDirectly,
  getDOBData,
  isKYCRequired,
  isUserInFamilyTier,
  shouldNavigateToDOB,
} from './utils';
import { isAbsherEligible } from 'src/features/verification/utils/handleNafathPurpose';

/**
 * Custom hook for managing authentication flow and navigation logic
 *
 * @description
 * This hook provides a comprehensive authentication controller that handles various
 * user verification scenarios including KYC, family tier management, prospect verification,
 * and different authentication flows. It manages the complex navigation logic based on
 * user status and requirements.
 *
 * @features
 * - User login and logout functionality
 * - KYC (Know Your Customer) verification handling
 * - Family tier and prospect verification flows
 * - Date of birth verification for minors
 * - Multi-step authentication processes
 * - Error handling and user feedback
 * - Navigation state management
 *
 * @dependencies
 * - React Navigation for screen navigation
 * - Redux for state management
 * - i18next for internationalization
 * - Custom API layer for backend communication
 * - Family tier controller for family-specific logic
 * - Auth utilities for business logic functions
 *
 * @example
 * ```javascript
 * const MyComponent = () => {
 *   const { navigationAction, navigationProcess } = useAuthController();
 *
 *   const handleLogin = async () => {
 *     await navigationAction(false, null);
 *   };
 *
 *   return (
 *     <Button
 *       onPress={handleLogin}
 *       loading={navigationProcess}
 *       title="Login"
 *     />
 *   );
 * };
 * ```
 *
 * @returns {Object} Authentication controller object
 * @returns {Function} returns.navigationAction - Main navigation function for authentication flow
 * @returns {boolean} returns.navigationProcess - Loading state indicator
 *
 * @see {@link useFamilyTierController} for family-specific operations
 * @see {@link PublicRoutes} for available public routes
 * @see {@link PrivateRoutes} for available private routes
 * @see {@link authUtils} for utility functions used in authentication flow
 */

type ReturnType = {
  navigationAction: (
    fromReg?: boolean,
    DOB_Rules?: ResponseWrapper<UpgradeConsumerRulesType> | null,
    pendingRequest?: GetFamilyRequestItemType
  ) => Promise<void>,
  navigationProcess: boolean,
};

export const useAuthController = (): ReturnType => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const loginStatus = useSelector(getLoginStatus);
  const consumerId = useSelector(getUserConsumerId);
  const { t } = useTranslation();

  const { pendingFamilyRequest, rejectedFamilyRequest, cancelFamilyRequest } =
    useFamilyTierController();

  /**
   * Handles errors consistently across the authentication flow
   *
   * @param {string|number} errorCode - The error code from API response
   * @param {boolean} [isNavigationError=false] - Whether this is a navigation-related error
   *
   * @description
   * This function provides centralized error handling for authentication operations.
   * It handles navigation fallbacks for specific error scenarios and dispatches
   * appropriate toast messages to inform the user.
   *
   * @example
   * ```javascript
   * try {
   *   await someAPICall();
   * } catch (error) {
   *   handleError(error.errorCode, true);
   * }
   * ```
   */
  const handleError = useCallback(
    (errorCode?: string, isNavigationError: boolean = false) => {
      if (
        errorCode === API.CONSTANTS.ERRORS.DORMANT_UNCLAIMED_CONSUMER_UNDER_AGE
      ) {
        navigation.navigate(
          PublicRoutes.AUTHENTICATION.DORMANT_UNCLAIMED_UNDER_AGE
        );
        return;
      }
      if (isNavigationError) {
        if (
          errorCode ===
          API.CONSTANTS.ERRORS.DORMANT_UNCLAIMED_CONSUMER_UNDER_AGE
        ) {
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.DORMANT_UNCLAIMED_UNDER_AGE
          );
          return;
        }
        const currentRoot = AppContext.getCurrentRoute();
        if (
          currentRoot === PublicRoutes.AUTHENTICATION.QUICK_LOGIN_CAMERA ||
          !currentRoot
        ) {
          navigation.navigate(PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE);
        }
      }
      dispatch(
        SetToast(API.getErrorMessage(errorCode), 'danger', isNavigationError)
      );
    },
    [dispatch, navigation]
  );

  /**
   * Handles family verification flows including pending and rejected requests
   *
   * @param {Object} rules - Consumer upgrade rules from API
   * @param {boolean} [rules.hasPendingLinkToFamilyRequest] - Whether user has pending family link request
   * @param {string} [rules.familyLinkPendingRequestCategory] - Category of pending request (e.g., 'URPAY_LINK_TO_FAMILY')
   * @param {boolean} [rules.hasPendingMobileChangeRequest] - Whether user has pending mobile number change request
   * @param {boolean} [rules.requiresParentVerification] - Whether parent verification is needed for rejected requests
   *
   * @returns {Promise<boolean>} True if family verification was handled and navigation occurred, false otherwise
   *
   * @description
   * Manages family-specific verification flows including:
   * - Pending family link requests requiring parent approval
   * - Pending mobile change requests requiring parent approval
   * - Rejected family requests showing rejection results to kids
   *
   * The function checks upgrade rules and navigates to appropriate screens based on the request type:
   * - For pending requests: navigates to ParentApprovalPending screen
   * - For rejected requests: navigates to KidRejectionResult screen
   *
   * Sets up necessary translation context before navigation.
   *
   * @example
   * ```javascript
   * // Handle pending family link request
   * const rules = {
   *   hasPendingLinkToFamilyRequest: true,
   *   familyLinkPendingRequestCategory: 'URPAY_LINK_TO_FAMILY'
   * };
   * const wasHandled = await handleFamilyVerification(rules);
   * if (wasHandled) {
   *   return; // Exit early as navigation was handled
   * }
   * ```
   *
   * @example
   * ```javascript
   * // Handle rejected family request
   * const rules = {
   *   requiresParentVerification: true
   * };
   * const wasHandled = await handleFamilyVerification(rules);
   * ```
   *
   * @async
   */
  const handleFamilyVerification = useCallback(
    async (
      rules: UpgradeConsumerRulesType,
      pendingRequest?: GetFamilyRequestItemType
    ) => {
      if (
        rules?.requiresParentVerification &&
        pendingRequest &&
        pendingRequest.status === 'REJECTED'
      ) {
        navigation.navigate(
          PublicRoutes.AUTHENTICATION.REGISTRATION_THROUGH_PARENT
        );
        return true;
      }

      if (
        (rules?.hasPendingLinkToFamilyRequest &&
          rules?.familyLinkPendingRequestCategory === 'URPAY_LINK_TO_FAMILY') ||
        rules?.hasPendingMobileChangeRequest
      ) {
        if (rules?.requiresNafath && !rules?.requiresParentVerification) {
          const response = await cancelFamilyRequest(pendingRequest);
          if (response) {
            navigation.navigate(
              PublicRoutes.AUTHENTICATION.MultiStepVerifications
            );
            return true;
          }
        }
        const request = await pendingFamilyRequest();
        if (request) {
          AppContext.put('t', t);
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.ParentApprovalPending,
            { item: request }
          );
          return true;
        }
      } else if (rules?.requiresParentVerification) {
        const request = await rejectedFamilyRequest();
        if (request) {
          AppContext.put('t', t);
          const loginData = AppContext.get(LOGIN_DATA, true);
          if (
            request.lastUpdateReason !== '2' ||
            request.mobileNumber === loginData?.mobile
          )
            navigation.navigate(
              PublicRoutes.AUTHENTICATION.KidRejectionResult,
              { item: request }
            );
          else navigation.navigate(PublicRoutes.AUTHENTICATION.VerifyScreen);
          return true;
        }
      }
      return false;
    },
    [pendingFamilyRequest, rejectedFamilyRequest, t, navigation]
  );

  /**
   * Handles navigation to appropriate verification screens based on requirements
   *
   * @param {Object} rules - Consumer upgrade rules from API
   * @param {boolean} rules.requiresParentVerification - Whether parent verification is needed
   * @param {boolean} rules.requiresNafath - Whether Nafath verification is needed
   * @param {boolean} fromReg - Whether user is coming from registration flow
   * @param {Object} DOB_Rules - Pre-provided DOB rules (bypasses API call)
   *
   * @description
   * Manages navigation to different verification screens based on user requirements:
   * - Date of birth verification for minors
   * - Parent verification for family accounts
   * - Multi-step verification for Nafath or other requirements
   *
   * @example
   * ```javascript
   * const rules = { requiresParentVerification: true };
   * handleVerificationNavigation(rules, false, null, null);
   * // User will be navigated to appropriate verification screen
   * ```
   */
  const handleVerificationNavigation = useCallback(
    (
      rules: UpgradeConsumerRulesType,
      fromReg: boolean,
      DOB_Rules: ResponseWrapper<UpgradeConsumerRulesType> | null
    ) => {
      const { unverifiedDateOfBirth, unverifiedDateOfBirthHijri } =
        getDOBData();

      if (shouldNavigateToDOB(rules, fromReg, DOB_Rules)) {
        navigation.navigate(
          PublicRoutes.AUTHENTICATION.REGISTRATION_DATE_OF_BIRTH,
          { unverifiedDateOfBirth, unverifiedDateOfBirthHijri }
        );
      } else {
        if (rules?.requiresParentVerification) {
          navigation.navigate(PublicRoutes.AUTHENTICATION.VerifyScreen, {
            rules,
          });
        } else {
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.MultiStepVerifications
          );
        }
      }
    },
    [navigation]
  );

  /**
   * Handles navigation to appropriate KYC verification screens
   *
   * @param {Object} rules - Consumer upgrade rules from API
   * @param {boolean} rules.isVerifiedByProspect - Whether user is verified by prospect
   *
   * @description
   * Directs users to the correct KYC verification screen based on their tier:
   * - Family tier users go to KID_PROFILE_KYC
   * - Regular users go to standard KYC screen
   *
   * @example
   * ```javascript
   * const rules = { isVerifiedByProspect: true };
   * handleKYCNavigation(rules);
   * // User will be navigated to family KYC screen
   * ```
   */
  const handleKYCNavigation = useCallback(
    (rules: UpgradeConsumerRulesType) => {
      if (isUserInFamilyTier(rules)) {
        navigation.reset({
          index: 0,
          routes: [{ name: PublicRoutes.AUTHENTICATION.KID_PROFILE_KYC }],
        });
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: PublicRoutes.AUTHENTICATION.KYC }],
        });
      }
    },
    [navigation]
  );

  /**
   * Performs the main login process and navigation to dashboard
   *
   * @returns {Promise<void>}
   *
   * @description
   * Handles the core login functionality:
   * - For already logged-in users: invalidates URLs and refreshes consumer details
   * - For new users: initiates login process and updates login status
   * - Finally navigates to the main dashboard with reset navigation stack
   *
   * @throws {Error} If login process fails or API calls encounter errors
   *
   * @example
   * ```javascript
   * try {
   *   await login();
   *   console.log('User successfully logged in');
   * } catch (error) {
   *   console.error('Login failed:', error);
   * }
   * ```
   */
  const login = useCallback(async () => {
    if (loginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
      await API.invalidatePostUrls();
      await Util.SharedProcess.GetConsumerDetails(consumerId, true);
    } else {
      await Util.SharedProcess.LoginProcess({ lang: i18n.language });
      dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    }

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: PrivateRoutes.DASHBOARD.DASHBOARD }],
      })
    );
  }, [loginStatus, consumerId, dispatch, navigation]);

  /**
   * Main navigation action function that orchestrates the authentication flow
   *
   * @param {boolean} [fromReg=false] - Whether user is coming from registration flow
   * @param {Object|null} [DOB_Rules=null] - Pre-provided DOB rules to bypass API call
   *
   * @returns {Promise<void>}
   *
   * @description
   * This is the main entry point for the authentication flow. It:
   * 1. Fetches or uses cached consumer upgrade rules
   * 2. Validates user status and requirements
   * 3. Handles various verification flows (family, KYC, etc.)
   * 4. Navigates to appropriate screens based on user state
   * 5. Provides comprehensive error handling
   *
   * The function handles multiple authentication scenarios:
   * - Prospect verification with different mobile numbers
   * - Family verification flows (pending/rejected requests)
   * - Direct login for eligible users
   * - Multi-step verification processes
   * - KYC requirement handling
   *
   * @throws {Error} If API calls fail or navigation encounters errors
   *
   * @example
   * ```javascript
   * // Basic usage from login screen
   * await navigationAction(false, null);
   *
   * // Usage from registration flow with pre-provided rules
   * const rules = { isVerifiedByProspect: true };
   * await navigationAction(true, rules);
   * ```
   */
  const navigationAction = useCallback(
    async (
      fromReg: boolean = false,
      DOB_Rules: ResponseWrapper<UpgradeConsumerRulesType> | null = null,
      pendingRequest?: GetFamilyRequestItemType,
      absherSkipped: boolean = false
    ) => {
      try {
        setLoading(true);

        // Fetch or use cached upgrade rules
        const response =
          DOB_Rules ??
          (await fetchOrCache(
            () => API.API_Calls.ConsumerMng.upgradeConsumerRules(),
            UPGRADE_RULES
          ));

        if (response.withError === true) {
          handleError(response.errorCode);
          return;
        }

        const rules = response.body;
        if (!rules) return;
        const requiresKYC = isKYCRequired(rules);

        setLoading(false);

        // Check for prospect with different mobile number
        if (rules?.isVerifiedByProspect && rules?.mobileNumber) {
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.REGISTRATION_PROSPECT_MOBILE_PENDING
          );
          return;
        }

        // Dispatch consumer rules and reset theme
        dispatch(setUserUpgradeConsumerRules(rules));
        initTheme();

        // Handle family verification flows
        const familyHandled = await handleFamilyVerification(
          rules,
          pendingRequest
        );
        if (familyHandled) return;

        // Check if user can login directly
        const canLoginDirectly = canUserLoginDirectly(rules, requiresKYC);

        if (canLoginDirectly) {
          await login();
        } else if (rules?.requiresParentVerification || rules?.requiresNafath) {
          handleVerificationNavigation(rules, fromReg, DOB_Rules);
        } else if (rules?.requiresTahakook) {
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.MultiStepVerifications
          );
        } else if (
          isAbsherEligible(rules) &&
          (fromReg || rules?.isDigitalIdGracePeriodExpired) &&
          !absherSkipped
        ) {
          navigation.navigate(PrivateRoutes.ABSHER.CONSENT, {
            onSuccess: (skipped) =>
              navigationAction(fromReg, DOB_Rules, pendingRequest, skipped),
          });
        } else if (requiresKYC) {
          handleKYCNavigation(rules);
        } else {
          // Default: perform login
          await login();
        }
      } catch (e) {
        handleError(e.errorCode, true);
      } finally {
        _.delay(() => setLoading(false), 500);
      }
    },
    [
      handleError,
      dispatch,
      navigation,
      handleFamilyVerification,
      login,
      handleVerificationNavigation,
      handleKYCNavigation,
    ]
  );

  return {
    navigationAction,
    navigationProcess: loading,
  };
};
