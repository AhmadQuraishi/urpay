/**
 * Error code detection and handling utilities
 *
 * Identifies specific error codes and determines appropriate action
 */

/**
 * Common transfer error codes
 */
export enum ErrorCodeMap {
  FEE_CHANGE = 'FEE_CHANGE',
  FEE_CHANGE_NOTIFICATION = 'FEE_CHANGE_NOTIFICATION',
  DOB_REQUIRED = 'DOB_REQUIRED',
  DATE_OF_BIRTH_REQUIRED = 'DATE_OF_BIRTH_REQUIRED',
  ENTER_AMOUNT_REQUIRED = 'ENTER_AMOUNT_REQUIRED',
  AML_BLOCK = 'AML_BLOCK',
  AML_MANUAL_REVIEW = 'AML_MANUAL_REVIEW',
  INSUFFICIENT_BALANCE = 'INSUFFICIENT_BALANCE',
  INVALID_BENEFICIARY = 'INVALID_BENEFICIARY',
}

/**
 * Check if error code indicates a fee change
 */
export const isFeeChangeError = (errorCode?: string | null): boolean => {
  if (!errorCode) return false;
  return (
    errorCode === ErrorCodeMap.FEE_CHANGE ||
    errorCode === ErrorCodeMap.FEE_CHANGE_NOTIFICATION ||
    errorCode.toUpperCase().includes('FEE_CHANGE')
  );
};

/**
 * Check if error code indicates DOB is required
 */
export const isDOBRequiredError = (errorCode?: string | null): boolean => {
  if (!errorCode) return false;
  return (
    errorCode === ErrorCodeMap.DOB_REQUIRED ||
    errorCode === ErrorCodeMap.DATE_OF_BIRTH_REQUIRED ||
    errorCode.toUpperCase().includes('DOB') ||
    errorCode.toUpperCase().includes('DATE_OF_BIRTH')
  );
};

/**
 * Check if error requires entering amount again
 */
export const requiresEnterAmountScreen = (
  errorCode?: string | null,
): boolean => {
  if (!errorCode) return false;
  return (
    errorCode === ErrorCodeMap.ENTER_AMOUNT_REQUIRED ||
    errorCode === ErrorCodeMap.FEE_CHANGE ||
    errorCode === ErrorCodeMap.FEE_CHANGE_NOTIFICATION
  );
};

/**
 * Check if error indicates AML block
 */
export const isAMLBlockError = (errorCode?: string | null): boolean => {
  if (!errorCode) return false;
  return (
    errorCode === ErrorCodeMap.AML_BLOCK ||
    errorCode.toUpperCase().includes('AML_BLOCK')
  );
};

/**
 * Check if error indicates AML manual review
 */
export const isAMLManualReviewError = (errorCode?: string | null): boolean => {
  if (!errorCode) return false;
  return (
    errorCode === ErrorCodeMap.AML_MANUAL_REVIEW ||
    errorCode.toUpperCase().includes('MANUAL_REVIEW')
  );
};

/**
 * Check if error indicates insufficient balance
 */
export const isInsufficientBalanceError = (
  errorCode?: string | null,
): boolean => {
  if (!errorCode) return false;
  return (
    errorCode === ErrorCodeMap.INSUFFICIENT_BALANCE ||
    errorCode.toUpperCase().includes('INSUFFICIENT') ||
    errorCode.toUpperCase().includes('BALANCE')
  );
};
