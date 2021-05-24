// @flow

import type {OnValidationFinishedType} from './confirm';

export type OnValidationFinishedType = {
  fees: string,
  vat: string,
  total: string,
};
export type OnInitiateFinishedType = {
  ref: string,
  mobile: string,
  otpToken: string,
};

export type TopupLoyalityPagesType = null | 'confirm' | 'otp' | 'result';

export type TopupLoyalityContextType = {
  selectedAmt: string,
  pageName: TopupLoyalityPagesType,
  validationResult: OnValidationFinishedType,
  initiateResult: OnInitiateFinishedType,
};

/**
 * 0507006565
 * 2148434869
 */
