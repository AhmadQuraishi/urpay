// @flow
import type {APIResponseT} from 'src/api/index.types';

export interface CashOutInterface {
  validateQRCashOut(ValidateQRCashOutReq): APIResponseT<ValidateQRCashOutRes>;

  createQRCashOut(CreateQRCashOutReq): APIResponseT<CreateQRCashOutRes>;

  initiateQRCashOut(InitiateQRCashOutReq): APIResponseT<InitiateQRCashOutRes>;

  executeQRCashOut(ExecuteQRCashOutReq): APIResponseT<ExecuteQRCashOutRes>;
}

export type ValidateQRCashOutReq = {
  walletNumber: string,
  amount: {
    currency: 'SAR',
    value: number,
  },
  transactionRequestType: 'PAY_QR_ATM_ONUS',
};

export type ValidateQRCashOutRes = {
  fees: {
    category: 'FIXED' | 'PERCENTAGE',
    feeAmount: {
      currency: string,
      value: number,
    },
    isVisible: true,
    mode: 'DEBIT_MORE' | 'CREDIT_LESS',
    percentage: number,
    type: 'PAY' | 'PARTNER',
    vatAmount: {
      currency: string,
      value: number,
    },
  },
};

export type CreateQRCashOutReq = {
  walletNumber: string,
  clientTimestamp: string,
  amount: {
    currency: 'SAR',
    value: number,
  },
  transactionRequestType: 'PAY_QR_ATM_ONUS',
};

export type InitiateQRCashOutReq = {
  qrCode: string,
  clientTimestamp: string,
};

export type ExecuteQRCashOutReq = {
  otp: string,
  clientTimestamp: string,
};

export type CreateQRCashOutRes = {};
export type InitiateQRCashOutRes = {};
export type ExecuteQRCashOutRes = {};
