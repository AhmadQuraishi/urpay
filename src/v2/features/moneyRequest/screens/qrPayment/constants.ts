export const QR_PAYMENT_ROUTES = {
  CONFIRMATION: 'MoneyRequestQRPaymentConfirmation',
  OTP: 'MoneyRequestQRPaymentOTP',
};

export const QR_PAYMENT_ERROR_CODES = {
  QR_EXPIRED: 'E700079',
  IVR_REQUIRED: 'E430191',
};

export type QRPaymentData = {
  amount: number;
  requesterName: string;
  requesterWalletNumber: string;
  requesterMobileNumber: string;
  expiryDate?: string;
  xVerificationToken?: string;
};
