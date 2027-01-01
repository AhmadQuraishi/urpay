import * as Yup from 'yup';
import languageUtil from 'src/util/languageUtil';

/** Aligns with H2H beneficiary full name limits (backend). */
export const LOCAL_BENEFICIARY_FULL_NAME_MAX_LENGTH = 140;

/** Latin letters + Arabic script letters per segment (no digits/punctuation). */
const SEGMENT_LETTERS_ONLY =
  /^[\p{Script=Arabic}a-zA-Z]+$/u;

/**
 * Full name: ≥2 words, single spaces only, each word ≥2 chars, EN+AR letters only,
 * max length {@link LOCAL_BENEFICIARY_FULL_NAME_MAX_LENGTH}.
 */
export function isValidLocalBeneficiaryFullName(
  value: string | null | undefined
): boolean {
  if (value == null || typeof value !== 'string') {
    return false;
  }
  if (
    value.length === 0 ||
    value.length > LOCAL_BENEFICIARY_FULL_NAME_MAX_LENGTH
  ) {
    return false;
  }
  if (/^\s|\s$/.test(value)) {
    return false;
  }
  if (/\s{2,}/.test(value)) {
    return false;
  }
  if (/\p{Nd}/u.test(value)) {
    return false;
  }

  const segments = value.split(' ');
  if (segments.length < 2) {
    return false;
  }
  for (const segment of segments) {
    if (segment.length < 2) {
      return false;
    }
    if (!SEGMENT_LETTERS_ONLY.test(segment)) {
      return false;
    }
  }
  return true;
}

export const validateLocalTransfer = Yup.object().shape({
  iban: Yup.string().test(
    'iban',
    languageUtil.t('errorCodes.E470057'),
    (value) => /^SA\d{2}\d{2}\d{18}$/.test(value || '')
  ),
  accountHolderName: Yup.string().test(
    'accountHolderName',
    languageUtil.t('errorCodes.E470031'),
    (value) => isValidLocalBeneficiaryFullName(value ?? '')
  ),
});
