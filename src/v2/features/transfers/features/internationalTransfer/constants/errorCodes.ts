/**
 * Error code constants for International Transfer
 * 
 * Centralized error codes to avoid magic strings
 */

export const TRANSFER_ERROR_CODES = {
  // Validation errors
  INVALID_PROVIDER: 'INVALID_PROVIDER',
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  MISSING_DETAILS: 'MISSING_DETAILS',
  INVALID_TRANSACTION_TYPE: 'INVALID_TRANSACTION_TYPE',
  AML_CHECK_FAILED: 'AML_CHECK_FAILED',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  
  // Execution errors
  BUSINESS_ERR_TRANSACTION_SEND_AMOUNT_CANNOT_BE_ZERO: 'BusinessErrTransactionSendAmountcannotbeZero',
  TRANSACTION_CANNOT_BE_COMPLETED: 'E700066',
  
  // Estimate errors
  ESTIMATE_FAILED: 'ESTIMATE_FAILED',
} as const;

export type TransferErrorCode = typeof TRANSFER_ERROR_CODES[keyof typeof TRANSFER_ERROR_CODES];


