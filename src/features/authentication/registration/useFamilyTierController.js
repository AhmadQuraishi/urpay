// @flow
import type {GetFamilyRequestItemType} from 'src/api/family.types';
import {PrivateRoutes, PublicRoutes} from 'src/routes/RoutesList';
import {Util} from 'src/util';
import {CommonActions, useNavigation} from '@react-navigation/core';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import API from 'urpay/api';
import {
  ClearAccountParentVerification,
  LOGIN_STATUS,
  SetLoginStatus,
} from 'urpay/redux/redux.actions';
import {getLoginStatus} from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';

/**
 * @typedef {Object} FamilyTierControllerReturn
 * @property {Function} navigationAction - Handles navigation logic based on login status and family requests
 * @property {Function} pendingFamilyRequest - Fetches pending family requests for the current user
 * @property {Function} rejectedFamilyRequest - Fetches rejected family requests for the current user
 */

/**
 * Custom hook for managing family tier controller functionality
 *
 * This hook provides navigation control and family request management capabilities
 * for the family tier feature. It handles different navigation flows based on user
 * login status and manages both pending and rejected family requests.
 *
 * @returns {FamilyTierControllerReturn} Object containing navigation and family request functions
 *
 * @example
 * ```javascript
 * const {
 *   navigationAction,
 *   pendingFamilyRequest,
 *   rejectedFamilyRequest
 * } = useFamilyTierController();
 *
 * // Handle navigation based on current state
 * await navigationAction();
 *
 * // Check for pending requests
 * const pendingRequest = await pendingFamilyRequest();
 *
 * // Check for rejected requests
 * const rejectedRequest = await rejectedFamilyRequest();
 * ```
 */

type ReturnType = {
  navigationAction: () => Promise<void>,
  pendingFamilyRequest: () => Promise<null | GetFamilyRequestItemType>,
  rejectedFamilyRequest: () => Promise<null | GetFamilyRequestItemType>,
  cancelFamilyRequest: (
    item?: GetFamilyRequestItemType
  ) => Promise<null | GetFamilyRequestItemType>,
};
export const useFamilyTierController = (): ReturnType => {
  const navigation = useNavigation();
  const loginStatus = useSelector(getLoginStatus);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();

  /**
   * Fetches pending family requests for the current user
   *
   * Retrieves family requests with 'PENDING' status and filters for
   * LINK_TO_FAMILY and MOBILE_CHANGE request types.
   *
   * @async
   * @function pendingFamilyRequest
   * @returns {Promise<GetFamilyRequestItemType|null>} The first matching pending family request or null
   *
   * @example
   * ```javascript
   * const request = await pendingFamilyRequest();
   * if (request) {
   *   console.log('Pending request found:', request);
   * }
   * ```
   */
  const pendingFamilyRequest = useCallback(async () => {
    try {
      const familyRequests =
        await API.API_Calls.FamilyRequest.getFamilyRequests({
          limit: 1,
          offset: 0,
          requestUserRole: 'REQUESTER',
          status: 'PENDING',
          statusCategory: 'PENDING',
          invalidateCache: true,
        });

      if (familyRequests.withError) {
        return null;
      }

      const familyLinkingRequest = familyRequests.familyRequests.find(
        ({type}) => ['LINK_TO_FAMILY', 'MOBILE_CHANGE'].includes(type)
      );

      return familyLinkingRequest || null;
    } catch (err) {
      console.error('Error fetching pending family requests:', err);
      return null;
    }
  }, []);

  /**
   * Fetches rejected family requests for the current user
   *
   * Retrieves family requests with 'REJECTED' status and filters for
   * LINK_TO_FAMILY and MOBILE_CHANGE request types.
   *
   * @async
   * @function rejectedFamilyRequest
   * @returns {Promise<GetFamilyRequestItemType|null>} The first matching rejected family request or null
   *
   * @example
   * ```javascript
   * const rejectedRequest = await rejectedFamilyRequest();
   * if (rejectedRequest) {
   *   console.log('Rejected request found:', rejectedRequest);
   * }
   * ```
   */
  const rejectedFamilyRequest = useCallback(async () => {
    try {
      const familyRequests =
        await API.API_Calls.FamilyRequest.getFamilyRequests({
          limit: 1,
          offset: 0,
          requestUserRole: 'REQUESTER',
          status: 'REJECTED',
          invalidateCache: true,
        });

      if (familyRequests.withError) {
        return null;
      }

      const familyLinkingRequest = familyRequests.familyRequests.find(
        ({type}) => ['LINK_TO_FAMILY', 'MOBILE_CHANGE'].includes(type)
      );

      return familyLinkingRequest || null;
    } catch (err) {
      console.error('Error fetching rejected family requests:', err);
      return null;
    }
  }, []);

  const cancelFamilyRequest = useCallback(
    async (item?: GetFamilyRequestItemType) => {
      try {
        const response = await API.API_Calls.FamilyRequest.updateFamilyRequest({
          familyRequestId: item?.id,
          action: 'CANCEL',
        });

        if (response.withError) {
          return null;
        }

        return true;
      } catch (err) {
        console.error('Error updating family requests:', err);
        return null;
      }
    },
    []
  );

  /**
   * Handles navigation logic based on user login status and family requests
   *
   * This function performs different navigation flows:
   * - If user is logged in: navigates to dashboard and gets tier details
   * - If user is not logged in: checks for pending family requests
   *   - If pending requests exist: navigates to parent approval pending screen
   *   - If no pending requests: initiates login process
   *
   * After processing, it sets the login status and clears parent verification.
   *
   * @async
   * @function navigationAction
   * @returns {Promise<void>} Promise that resolves when navigation is complete
   *
   * @example
   * ```javascript
   * // Handle navigation based on current state
   * await navigationAction();
   * ```
   */
  const navigationAction = useCallback(async () => {
    if (loginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
        })
      );
      await Util.SharedProcess.GetTierDetails();
    } else {
      const requests = await pendingFamilyRequest();

      if (requests) {
        AppContext.put('t', t);
        return navigation.navigate(
          PublicRoutes.AUTHENTICATION.ParentApprovalPending,
          {item: requests}
        );
      }

      await Util.SharedProcess.LoginProcess({lang: i18n.language});
    }

    dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
    setTimeout(() => dispatch(ClearAccountParentVerification()), 400);
  }, [
    loginStatus,
    i18n.language,
    dispatch,
    navigation,
    pendingFamilyRequest,
    t,
  ]);

  return {
    navigationAction,
    pendingFamilyRequest,
    rejectedFamilyRequest,
    cancelFamilyRequest,
  };
};
