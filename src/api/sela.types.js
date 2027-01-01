// @flow
import type {APIResponseType, WalletTypes} from '../util/types';
import type {LoginResType} from './authentication.types';
import {InitiateCardTopUpResType} from './payments.types';

export interface SelaInterface {
  getSelaQRList(
    req: GetSelaQRListReqType
  ): Promise<{body: GetSelaQRListResType} & APIResponseType>;

  updateSelaQR(
    req: UpdateSelaQRReqType
  ): Promise<{body: UpdateSelaQRResType} & APIResponseType>;

  addSelaQR(
    req: AddSelaQRReqType
  ): Promise<{body: AddSelaQRResType} & APIResponseType>;

  validateWalletToSelaTransfer(
    req: ValidateWalletToSelaTransferReqType
  ): Promise<{body: ValidateWalletToSelaTransferResType} & APIResponseType>;

  executeWalletToSelaTransfer(
    req: ExecuteWalletToSelaTransferReqType
  ): Promise<{body: ExecuteWalletToSelaTransferResType} & APIResponseType>;

  deleteSelaQR(
    req: DeleteSelaQRReqType
  ): Promise<{body: DeleteSelaQRResType} & APIResponseType>;

  getSelaQRDetails(
    req: GetSelaQRDetailsReqType
  ): Promise<{body: GetSelaQRDetailsResType} & APIResponseType>;
}

export type GetSelaQRListReqType = {
  limit: number,
  offset: number,
  selaQRGuid: number,
};

export type GetSelaQRListResType = {
  count: number,
  selaQRResourceList: {
    selaQRAlias: string,
    selaQRGuid: string,
  }[],
};

export type UpdateSelaQRReqType = {
  selaQRAlias: string,
  selaQRGuid: string,
};
export type UpdateSelaQRResType = {};

export type AddSelaQRReqType = {
  selaQRAlias: string,
  selaQRGuid: string,
};
export type AddSelaQRResType = {
  balance: number,
};

export type ValidateWalletToSelaTransferReqType = {
  selaQRGuid: string,
  sourceWalletNumber: string,
  amount: {
    currency: string,
    value: number,
  },
  transactionRequestType: string,
};

export type ValidateWalletToSelaTransferResType = {
  selaQRCurrentBalance: number,
  fees: {
    category: 'FIXED' | 'PERCENTAGE',
    feeAmount: {
      currency: string,
      value: number,
    },
    isVisible: boolean,
    mode: 'CREDIT_LESS' | 'DEBIT_MORE',
    percentage: string,
    type: 'PARTNER' | 'PAY',
    vatAmount: {
      currency: string,
      value: number,
    },
  }[],
};

export type ExecuteWalletToSelaTransferReqType = {
  selaQRGuid: string,
  sourceWalletNumber: string,
  amount: {
    currency: string,
    value: number,
  },
  transactionRequestType: string,
};

export type ExecuteWalletToSelaTransferResType = {
  transactionReferenceId: string,
};

export type DeleteSelaQRReqType = {
  selaQRGuid: string,
};

export type DeleteSelaQRResType = {
  selaQRGuid: string,
};

export type GetSelaQRDetailsReqType = {
  qr_guid: string,
};

export type GetSelaQRDetailsResType = {
  balance: number,
};
