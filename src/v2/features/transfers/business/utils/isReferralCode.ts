/**
 * Detects whether a code entered in the shared promo/referral field is a referral code.
 * Uses the remote-config `referralCodeValidation` regex as the single source of truth
 * (covers both the legacy `UR-...` format and the new `05` + 8-digit format).
 */

import {Util} from 'src/util';

export const isReferralCode = (code?: string): boolean => {
  const trimmed = code?.trim() ?? '';
  if (!trimmed) {
    return false;
  }
  const referralRegex = Util.RemoteConfig.getRegexConfig()?.referralCodeValidation;
  if (!referralRegex) {
    return false;
  }
  try {
    return new RegExp(referralRegex).test(trimmed);
  } catch {
    return false;
  }
};
