// @flow

import {Util} from 'src/util';
import AppContext, {LOGIN_DOB} from 'src/util/AppContext';
import {RootReducer} from '../../../../../App';
import type {UpgradeConsumerRulesType} from 'src/api/consumerMng.types';
import type {ResponseWrapper} from 'src/types/utils/index.ts';

/**
 * Family tier constants for user classification
 * @type {Array<string>}
 * @readonly
 */
const FAMILY_TIERS = [
  Util.Constants.TIERS_LIST.FAMILY,
  Util.Constants.TIERS_LIST.ARB,
];

/**
 * KYC status constants that require verification
 * @type {Array<string>}
 * @readonly
 */
const KYC_REQUIRED_STATUSES = ['KYCExpired', 'KYCNeverFilled'];

/**
 * Determines if user is in a family tier based on their wallet tier or prospect status
 *
 * @param {Object} rules - Consumer upgrade rules from API
 * @param {boolean} [rules.isVerifiedByProspect] - Whether user is verified by prospect
 *
 * @returns {boolean} True if user is in family tier, false otherwise
 *
 * @description
 * Checks if the user belongs to a family tier by examining their wallet tier
 * or prospect verification status. Family tier users have different KYC requirements.
 *
 * @example
 * ```javascript
 * const rules = { isVerifiedByProspect: true };
 * const isFamilyUser = isUserInFamilyTier(rules);
 * if (isFamilyUser) {
 *   // Apply family-specific logic
 * }
 * ```
 */
export const isUserInFamilyTier = (
  rules: UpgradeConsumerRulesType
): boolean => {
  const loginResponse = RootReducer.getState().LoginData;
  const userTier = loginResponse?.body?.wallets?.[0]?.tier;

  return FAMILY_TIERS.includes(userTier) || rules?.isVerifiedByProspect;
};

/**
 * Checks if KYC (Know Your Customer) verification is required for the user
 *
 * @param {Object} rules - Consumer upgrade rules from API
 * @param {string} [rules.kycRequiredReason] - Reason why KYC is required
 *
 * @returns {boolean} True if KYC is required, false otherwise
 *
 * @description
 * Determines if the user needs to complete KYC verification based on their
 * current KYC status. Returns true for expired or never-filled KYC statuses.
 *
 * @example
 * ```javascript
 * const rules = { kycRequiredReason: 'KYCExpired' };
 * const needsKYC = isKYCRequired(rules);
 * if (needsKYC) {
 *   // Redirect to KYC flow
 * }
 * ```
 */
export const isKYCRequired = (rules: UpgradeConsumerRulesType): boolean => {
  return Util.Functions.isKYCRequired(rules?.kycRequiredReason);
};

/**
 * Determines if KYC requirements can be bypassed for the user
 *
 * @param {Object} rules - Consumer upgrade rules from API
 * @param {string} [rules.kycRequiredReason] - Reason why KYC is required
 *
 * @returns {boolean} True if KYC can be bypassed, false otherwise
 *
 * @description
 * Checks if the user can bypass KYC requirements. This is allowed when
 * there's no KYC requirement or only for never-filled KYC status.
 *
 * @example
 * ```javascript
 * const rules = { kycRequiredReason: 'KYCNeverFilled' };
 * const canBypass = canBypassKYC(rules);
 * if (canBypass) {
 *   // Allow user to proceed without KYC
 * }
 * ```
 */
export const canBypassKYC = (rules: UpgradeConsumerRulesType): boolean => {
  return (
    !rules?.kycRequiredReason || rules?.kycRequiredReason === 'KYCNeverFilled'
  );
};

/**
 * Determines if user can login directly without additional verification steps
 *
 * @param {Object} rules - Consumer upgrade rules from API
 * @param {boolean} rules.isVerifiedByProspect - Whether user is verified by prospect
 * @param {boolean} rules.hasPendingLinkToFamilyRequest - Whether user has pending family link
 * @param {boolean} requiresKYC - Whether KYC is required for this user
 *
 * @returns {boolean} True if user can login directly, false otherwise
 *
 * @description
 * Evaluates whether the user can proceed directly to login without additional
 * verification steps. This happens in two scenarios:
 * 1. Verified prospect without KYC requirements
 * 2. Pending family request with bypassable KYC
 *
 * @example
 * ```javascript
 * const rules = { isVerifiedByProspect: true };
 * const requiresKYC = false;
 * const canLogin = canUserLoginDirectly(rules, requiresKYC);
 * if (canLogin) {
 *   await performLogin();
 * }
 * ```
 */
export const canUserLoginDirectly = (
  rules: UpgradeConsumerRulesType,
  requiresKYC: boolean
): boolean => {
  // Verified prospect without KYC requirements
  const prospectCanLogin = rules?.isVerifiedByProspect && !requiresKYC;

  // Pending family request with bypassable KYC
  const familyRequestCanLogin =
    rules?.hasPendingLinkToFamilyRequest && canBypassKYC(rules);

  return prospectCanLogin || familyRequestCanLogin;
};

/**
 * Date of birth data structure
 * @typedef {Object} DOBData
 * @property {string} dateOfBirth - User's verified date of birth
 * @property {string} dateOfBirthHijri - User's verified Hijri date of birth
 * @property {string} unverifiedDateOfBirth - User's unverified date of birth
 * @property {string} unverifiedDateOfBirthHijri - User's unverified Hijri date of birth
 */

/**
 * Retrieves date of birth data from application context
 *
 * @returns {DOBData} DOB data object
 * @returns {string} returns.dateOfBirth - User's verified date of birth
 * @returns {string} returns.dateOfBirthHijri - User's verified Hijri date of birth
 * @returns {string} returns.unverifiedDateOfBirth - User's unverified date of birth
 * @returns {string} returns.unverifiedDateOfBirthHijri - User's unverified Hijri date of birth
 *
 * @description
 * Extracts date of birth information from the application context.
 * This data is used for age verification and compliance purposes.
 *
 * @example
 * ```javascript
 * const { dateOfBirth, dateOfBirthHijri } = getDOBData();
 * if (!dateOfBirth) {
 *   // Handle missing DOB scenario
 * }
 * ```
 */
export const getDOBData = (): {
  dateOfBirth: string,
  dateOfBirthHijri: string,
  unverifiedDateOfBirth: string,
  unverifiedDateOfBirthHijri: string,
} => {
  const dobData = AppContext.get(LOGIN_DOB) || {};
  return {
    dateOfBirth: dobData.dateOfBirth,
    dateOfBirthHijri: dobData.dateOfBirthHijri,
    unverifiedDateOfBirth: dobData.unverifiedDateOfBirth,
    unverifiedDateOfBirthHijri: dobData.unverifiedDateOfBirthHijri,
  };
};

/**
 * Determines if user should be navigated to date of birth verification screen
 *
 * @param {Object} rules - Consumer upgrade rules from API
 * @param {boolean} rules.requiresParentVerification - Whether parent verification is needed
 * @param {boolean} rules.requiresNafath - Whether Nafath verification is needed
 * @param {boolean} fromReg - Whether user is coming from registration flow
 * @param {Object} DOB_Rules - Pre-provided DOB rules (bypasses API call)
 *
 * @returns {boolean} True if should navigate to DOB screen, false otherwise
 *
 * @description
 * Evaluates whether the user should be directed to the date of birth verification
 * screen. This happens when only one of parent verification or Nafath is required,
 * user is not from registration, no DOB rules are provided, and DOB data is missing.
 *
 * @example
 * ```javascript
 * const rules = { requiresParentVerification: true, requiresNafath: false };
 * const shouldNavigate = shouldNavigateToDOB(rules, false, null);
 * if (shouldNavigate) {
 *   // Navigate to DOB screen
 * }
 * ```
 */
export const shouldNavigateToDOB = (
  rules: UpgradeConsumerRulesType,
  fromReg: boolean,
  DOB_Rules: ResponseWrapper<UpgradeConsumerRulesType> | null
): boolean => {
  const {dateOfBirth, dateOfBirthHijri} = getDOBData();

  return (
    rules?.requiresParentVerification !== rules?.requiresNafath &&
    !fromReg &&
    !DOB_Rules &&
    (!dateOfBirth || !dateOfBirthHijri)
  );
};

/**
 * Constants exported for use in other modules
 */
export const AUTH_CONSTANTS = {
  FAMILY_TIERS,
  KYC_REQUIRED_STATUSES,
};
