import {toNumber} from 'src/v2/hooks/useLimitConsumption';

// The subset of the useLimitConsumption `limit` this helper reads: the raw
// per-dimension consumption plus the total-allowance fields the hook now
// computes internally (consumed + remaining; `null` when unlimited).
export interface ConsumedLimitInput {
  totalDailyOutgoingConsumption?: number | string;
  totalMonthlyOutgoingConsumption?: number | string;
  totalDailyIncomingConsumption?: number | string;
  totalMonthlyIncomingConsumption?: number | string;
  totalDailyOutgoingLimit?: number | null;
  totalMonthlyOutgoingLimit?: number | null;
  totalDailyIncomingLimit?: number | null;
  totalMonthlyIncomingLimit?: number | null;
  [key: string]: unknown;
}

export interface DerivedLimit {
  used: number;
  // total spending allowance (used + remaining). `null` when unlimited.
  total: number | null;
  // 0-100, clamped. 0 when total is unknown/unlimited.
  percent: number;
}

export interface DerivedLimits {
  daily: DerivedLimit;
  monthly: DerivedLimit;
}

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

const deriveOne = (
  consumption: unknown,
  total: number | null | undefined
): DerivedLimit => {
  const used = toNumber(consumption);

  // `null` is the hook's "unlimited" total — no finite ceiling to show.
  if (total == null) {
    return {used, total: null, percent: 0};
  }

  const totalNum = toNumber(total);
  const percent = totalNum > 0 ? clampPercent((used / totalNum) * 100) : 0;
  return {used, total: totalNum, percent};
};

/**
 * Shapes Daily and Monthly {used, total, percent} for display from a
 * useLimitConsumption `limit`. The total allowance (which already folds in the
 * consumer's tier and risk-factor caps) is computed inside the hook; here we
 * only pick the right dimension and derive `used`/`percent`. OUTGOING =
 * spending; INCOMING supported for completeness.
 */
const deriveLimits = (
  limit: ConsumedLimitInput | null | undefined,
  type: 'INCOMING' | 'OUTGOING' = 'OUTGOING'
): DerivedLimits => {
  const safe = limit || {};
  const isIncoming = type === 'INCOMING';

  const daily = deriveOne(
    isIncoming
      ? safe.totalDailyIncomingConsumption
      : safe.totalDailyOutgoingConsumption,
    isIncoming ? safe.totalDailyIncomingLimit : safe.totalDailyOutgoingLimit
  );

  const monthly = deriveOne(
    isIncoming
      ? safe.totalMonthlyIncomingConsumption
      : safe.totalMonthlyOutgoingConsumption,
    isIncoming
      ? safe.totalMonthlyIncomingLimit
      : safe.totalMonthlyOutgoingLimit
  );

  return {daily, monthly};
};

export default deriveLimits;
