export const W2W_ERROR_CODES = {
  // IVR verification required error (for amounts > 500 SAR)
  IVR_REQUIRED: 'E430191',
  // Cannot pay yourself error
  CANNOT_PAY_SELF: 'E430040',
} as const;

export type W2WErrorCode = typeof W2W_ERROR_CODES[keyof typeof W2W_ERROR_CODES];
