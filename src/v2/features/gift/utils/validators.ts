/**
 * Utility functions for gift feature
 */

/**
 * Sanitize number input
 * - Converts Arabic digits to English
 * - Removes non-numeric characters
 * - Limits to 5 digits + 2 decimals
 */
export const sanitizeAmountInput = (input: string): string => {
  const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  const ENGLISH_DIGITS = '0123456789';
  
  const translateArabicToEnglishDigits = (arabicStr: string): string => {
    return arabicStr.replace(
      /[٠١٢٣٤٥٦٧٨٩]/g,
      (char) => ENGLISH_DIGITS[ARABIC_DIGITS.indexOf(char)]
    );
  };

  let sanitizedValue = translateArabicToEnglishDigits(input);
  sanitizedValue = sanitizedValue.replace(/[^0-9.]/g, '');

  const matched = /(\d{1,5})[^.]*((?:\.\d{0,2})?)/.exec(sanitizedValue);
  if (!matched) {
    return '';
  }

  return matched[1] + (matched[2] || '');
};

/**
 * Sanitize gift message
 * - Removes special characters
 * - Trims whitespace
 */
export const sanitizeGiftMessage = (message: string): string => {
  return message.replace(/[&%$#*^@]/g, '').trim();
};

/**
 * Validate non-empty gift message
 */
export const isValidGiftMessage = (message: string): boolean => {
  const nonEmptyStringRegex = /^(?!\s*$).+/;
  return nonEmptyStringRegex.test(message);
};
