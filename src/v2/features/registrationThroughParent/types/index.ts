// TypeScript interfaces for registrationThroughParent feature.
//
// Migrated (scaffold) from legacy:
//   src/features/authentication/auth.registration.throughParent
//
// The legacy flow drove its state through Redux (SetAccountParentVerification).
// In v2 this state is kept locally and shared across steps via
// RegistrationThroughParentContext (see ../context).

/**
 * Screen names for the multi-step registration-through-parent flow.
 * Consumed by ScreenWithMultiSteps as the `screenNames` enum.
 */
export enum ParentRegistrationScreenNames {
  ADD_PARENT_NUMBER = 'AddParentNumber',
  ADD_PARENT_NATIONAL_ID = 'AddParentNationalId',
  ENTER_KID_NAME = 'EnterKidName',
  SUCCESS = 'ParentRegistrationSuccess',
}

/**
 * Parent proof-of-identity type returned by the ARB customer lookup.
 * (legacy: parentPoiType)
 */
export type ParentPoiType = string;

/**
 * Shared flow state for the registration-through-parent journey.
 * Replaces the legacy Redux `AccountParentVerificationType`.
 */
export interface IParentRegistrationState {
  /** Parent mobile number entered by the kid (local format, e.g. 05XXXXXXXX). */
  phoneNumber: string;
  /** Kid first name. */
  name: string;
  /** Parent national ID (only collected on the 3-step / non-UrPay path). */
  parentNationalID: string;
  /** POI type resolved from the ARB customer lookup. */
  parentPoiType: ParentPoiType;
  /** Whether the parent is an ARB (external family) customer. */
  isARB: boolean;
  /** 2 = parent is UrPay/ARB (skip national ID), 3 = collect national ID. */
  numberOfSteps: 2 | 3;
  /** In-flight submission flag. */
  submitting: boolean;
}

/**
 * Context state exposed to every step controller.
 * `setState` performs a shallow partial merge (mirrors SetAccountParentVerification).
 */
export interface IParentRegistrationContextStates extends IParentRegistrationState {
  setState: (partial: Partial<IParentRegistrationState>) => void;
  /** Reset the whole flow back to its initial values. */
  reset: () => void;
}

export const INITIAL_PARENT_REGISTRATION_STATE: IParentRegistrationState = {
  phoneNumber: '',
  name: '',
  parentNationalID: '',
  parentPoiType: '',
  isARB: false,
  numberOfSteps: 2,
  submitting: false,
};

export const PARENT_MOBILE_NUMBER_LENGTH = 10;
export const PARENT_NATIONAL_ID_LENGTH = 10;
