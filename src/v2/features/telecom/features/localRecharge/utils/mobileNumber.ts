import { parseIncompletePhoneNumber } from 'libphonenumber-js';
import toString from 'lodash/toString';

export const SAUDI_MOBILE_FORMAT = Object.freeze({
  countryCode: '966',
  internationalPrefix: '00',
  trunkPrefix: '0',
  nationalNumberLength: 9,
});

const { countryCode, internationalPrefix, trunkPrefix, nationalNumberLength } =
  SAUDI_MOBILE_FORMAT;

// Longest first so "00966…" isn't mistaken for a local number starting with 0
const COUNTRY_CODE_PREFIXES = [
  `${internationalPrefix}${countryCode}`,
  `+${countryCode}`,
  countryCode,
];

const LOCAL_MOBILE_PATTERN = `${trunkPrefix}?5\\d{8}`;
const STC_SERVICE_NUMBER_PATTERN = '8\\d{11}';

const NATIONAL_MOBILE_REGEX = /^5\d{8}$/;
const MOBILE_NUMBER_REGEX = new RegExp(`^${LOCAL_MOBILE_PATTERN}$`);
const MOBILE_OR_SERVICE_NUMBER_REGEX = new RegExp(
  `^(${LOCAL_MOBILE_PATTERN}|${STC_SERVICE_NUMBER_PATTERN})$`
);

const stripTrunkPrefix = (value: string): string =>
  value.startsWith(trunkPrefix) ? value.slice(trunkPrefix.length) : value;

/**
 * Cleans typed/pasted input without changing its format: removes spaces,
 * separators and bidi marks and converts Arabic digits, keeping any prefix
 * (+966 / 966 / 00966 / 0) exactly as the user entered it.
 */
export const sanitizeMobileNumberInput = (input?: string | null): string =>
  parseIncompletePhoneNumber(toString(input));

/**
 * Converts a Saudi mobile number in any common format
 * (+966…, 966…, 00966…, 05…, 5…) to the local `05XXXXXXXX` form used for
 * storage and display. STC service numbers (8…) are returned as-is.
 *
 * Incomplete input is only sanitized, and digits are never dropped, so
 * invalid numbers are left for validation to flag.
 */
export const normalizeSaudiMobileNumber = (input?: string | null): string => {
  const sanitized = sanitizeMobileNumberInput(input);
  const prefix = COUNTRY_CODE_PREFIXES.find((p) => sanitized.startsWith(p));
  if (!prefix) {
    return NATIONAL_MOBILE_REGEX.test(sanitized)
      ? `${trunkPrefix}${sanitized}`
      : sanitized;
  }

  const nationalNumber = stripTrunkPrefix(sanitized.slice(prefix.length));
  return nationalNumber.length < nationalNumberLength
    ? sanitized
    : `${trunkPrefix}${nationalNumber}`;
};

/** Format expected by the recharge APIs: 5XXXXXXXX, or 8… for STC service numbers. */
export const toApiMobileNumber = (input?: string | null): string =>
  stripTrunkPrefix(normalizeSaudiMobileNumber(input));

/**
 * Validates a number in any supported format. STC service numbers (8…) are
 * accepted only when `allowServiceNumbers` is true.
 */
export const isValidSaudiMobileNumber = (
  input: string | null | undefined,
  allowServiceNumbers: boolean
): boolean =>
  (allowServiceNumbers
    ? MOBILE_OR_SERVICE_NUMBER_REGEX
    : MOBILE_NUMBER_REGEX
  ).test(normalizeSaudiMobileNumber(input));
