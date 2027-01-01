// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import type {LoginResType} from './authentication.types';

export interface MarketplaceInterface {
  initiateURpayMarketpalcePayment(
    req: InitiateURpayMarketpalcePaymentReqType
  ): Promise<{body: InitiateURpayMarketpalcePaymentResType} & APIResponseType>;
  executeURpayMarketpalcePayment(
    req: ExecuteURpayMarketpalcePaymentReqType
  ): Promise<{body: ExecuteURpayMarketpalcePaymentResType} & APIResponseType>;
}

export type InitiateURpayMarketpalcePaymentReqType = {
  amount: {
    currency: string,
    value: number,
  },
  externalTransactionId: string,
  sourceConusmerWalletNumber: string,
  // Authorization: string,
};

export type InitiateURpayMarketpalcePaymentResType = {
  otpReference: string,
};

export type ExecuteURpayMarketpalcePaymentReqType = {
  amount: {
    currency: string,
    value: number,
  },
  externalTransactionId: string,
  sourceConusmerWalletNumber: string,
  otpReference: string,
  otpValue: string,
};

export type ExecuteURpayMarketpalcePaymentResType = {
  transactionReferenceId: string,
  externalTransactionId: string,
};
