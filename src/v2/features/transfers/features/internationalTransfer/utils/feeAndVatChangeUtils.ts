import {Util} from 'urpay/utils';

/**
 * FX / Fees change helpers for Confirmation banner
 * (kept separate from general confirmation utils)
 */
export enum RateChangeType {
  INCREASED = 'INCREASED',
  DECREASED = 'DECREASED',
  NONE = 'NONE',
}

export interface IRateAndFeeChangeParams {
  baselineExchangeRate?: number;
  baselineFees?: number;
  currentExchangeRate?: number;
  currentFees?: number;
}

export interface IRateAndFeeChangeResult {
  rateChangeType: RateChangeType;
  feeChangeType: RateChangeType;
}

const EPSILON = 0.000001;

const getChangeType = (baseline?: number, current?: number): RateChangeType => {
  if (baseline == null || current == null) {
    return RateChangeType.NONE;
  }

  if (current > baseline + EPSILON) {
    return RateChangeType.INCREASED;
  }

  if (current < baseline - EPSILON) {
    return RateChangeType.DECREASED;
  }

  return RateChangeType.NONE;
};

/**
 * Compute FX and fees change types compared to baseline.
 */
export function computeRateAndFeeChangeTypes(
  params: IRateAndFeeChangeParams
): IRateAndFeeChangeResult {
  const {baselineExchangeRate, baselineFees, currentExchangeRate, currentFees} =
    params;

  const rateChangeType = getChangeType(
    baselineExchangeRate,
    currentExchangeRate
  );
  const feeChangeType = getChangeType(baselineFees, currentFees);

  return {
    rateChangeType,
    feeChangeType,
  };
}

/**
 * Map FX / fees change types to banner translation key and style.
 *
 * Returns a translation key (or null) and a boolean indicating whether
 * the banner is a "success" (green) or "info" (blue) variant.
 */
export const getFeeAndVatBannerConfig = (
  rateChangeType: RateChangeType,
  feeChangeType: RateChangeType
): {messageKey: string | null; isSuccess: boolean} => {
  const hasRateIncrease = rateChangeType === RateChangeType.INCREASED;
  const hasRateDecrease = rateChangeType === RateChangeType.DECREASED;
  const hasFeeIncrease = feeChangeType === RateChangeType.INCREASED;
  const hasFeeDecrease = feeChangeType === RateChangeType.DECREASED;

  if (
    !hasRateIncrease &&
    !hasRateDecrease &&
    !hasFeeIncrease &&
    !hasFeeDecrease
  ) {
    return {messageKey: null, isSuccess: false};
  }

  // 1) Enjoy savings! Rates and fees have been lowered. (both decreased)
  if (hasRateDecrease && hasFeeDecrease) {
    return {messageKey: 'neopRemitt.Fees&Vat.Hint6', isSuccess: true};
  }

  // 2) Enjoy savings! Rates has been lowered. (only rate decreased)
  if (hasRateDecrease && !hasFeeIncrease && !hasFeeDecrease) {
    return {messageKey: 'neopRemitt.Fees&Vat.Hint1', isSuccess: true};
  }

  // 3) Enjoy savings! fees has been lowered. (only fee decreased)
  if (
    !hasRateIncrease &&
    !hasRateDecrease &&
    hasFeeDecrease &&
    !hasFeeIncrease
  ) {
    return {messageKey: 'neopRemitt.Fees&Vat.Hint5', isSuccess: true};
  }

  // 4) Fees may change during your transaction. (fees increased only)
  if (
    !hasRateIncrease &&
    !hasRateDecrease &&
    hasFeeIncrease &&
    !hasFeeDecrease
  ) {
    return {messageKey: 'neopRemitt.Fees&Vat.Hint2', isSuccess: false};
  }

  // 5) Rates may change during your transaction. (rates increased only)
  if (
    hasRateIncrease &&
    !hasRateDecrease &&
    !hasFeeIncrease &&
    !hasFeeDecrease
  ) {
    return {messageKey: 'neopRemitt.Fees&Vat.Hint4', isSuccess: false};
  }

  // 6) Rates and fees may change during your transaction. (mixed directions / other combos)
  return {messageKey: 'neopRemitt.Fees&Vat.Hint3', isSuccess: false};
};


