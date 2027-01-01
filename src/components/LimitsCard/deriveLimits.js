// @flow

// The subset of getWalletConsumedLimit fields this helper reads. Kept permissive
// (mixed + optional) so the hook's fully-typed `limit` is assignable to it.
export type ConsumedLimitInput = {
  +totalDailyOutgoingConsumption?: mixed,
  +totalDailyOutgoingRemainingLimit?: mixed,
  +totalMonthlyOutgoingConsumption?: mixed,
  +totalMonthlyOutgoingRemainingLimit?: mixed,
  +totalDailyIncomingConsumption?: mixed,
  +totalDailyIncomingRemainingLimit?: mixed,
  +totalMonthlyIncomingConsumption?: mixed,
  +totalMonthlyIncomingRemainingLimit?: mixed,
  ...
};

export type DerivedLimit = {
  used: number,
  // total spending allowance (used + remaining). `null` when unlimited.
  total: number | null,
  // 0-100, clamped. 0 when total is unknown/unlimited.
  percent: number,
  unlimited: boolean,
};

export type DerivedLimits = {
  daily: DerivedLimit,
  monthly: DerivedLimit,
};

const toNumber = (value: mixed): number => {
  const n = parseFloat((value: any));
  return Number.isFinite(n) ? n : 0;
};

const clampPercent = (value: number): number => {
  if (!Number.isFinite(value)) {
    return 0;
  }
  if (value < 0) {
    return 0;
  }
  if (value > 100) {
    return 100;
  }
  return value;
};

const deriveOne = (consumption: mixed, remainingLimit: mixed): DerivedLimit => {
  const used = toNumber(consumption);
  const remaining = toNumber(remainingLimit);

  // -1 (or any negative) is the backend's "unlimited" sentinel — no finite total.
  // const unlimited = toNumber(remainingLimit) < 0;
  // if (unlimited) {
  //   return {used, total: null, percent: 0, unlimited: true};
  // }

  const total = used + remaining;
  const percent = total > 0 ? clampPercent((used / total) * 100) : 0;
  return {used, total, percent, unlimited: false};
};

/**
 * Derives Daily and Monthly {used, total, percent} from a
 * getWalletConsumedLimit response (already merged into the hook's `limit`).
 * OUTGOING = spending; INCOMING supported for completeness.
 */
const deriveLimits = (
  limit: ?ConsumedLimitInput,
  type: 'INCOMING' | 'OUTGOING' = 'OUTGOING'
): DerivedLimits => {
  const safe: any = limit || {};
  const isIncoming = type === 'INCOMING';

  const daily = deriveOne(
    isIncoming
      ? safe.totalDailyIncomingConsumption
      : safe.totalDailyOutgoingConsumption,
    isIncoming
      ? safe.totalDailyIncomingRemainingLimit
      : safe.totalDailyOutgoingRemainingLimit
  );

  const monthly = deriveOne(
    isIncoming
      ? safe.totalMonthlyIncomingConsumption
      : safe.totalMonthlyOutgoingConsumption,
    isIncoming
      ? safe.totalMonthlyIncomingRemainingLimit
      : safe.totalMonthlyOutgoingRemainingLimit
  );

  return {daily, monthly};
};

export default deriveLimits;
