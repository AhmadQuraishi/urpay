import type {ContactType} from '../types';

/**
 * Money Request API Types
 */

export type CreateMoneyRequestReqType = {
  amount: number;
  currency: string;
  receiverMobileNumber: string;
  receiverName?: string;
  requesterMobileNumber: string;
  requesterWalletNumber: string;
  transactionRequestType: string;
  transactionPurpose: string;
  transactionDescription: string;
  nationality?: string;
};

export type CreateMoneyRequestResType = {
  requestId: string;
};

export type CreateBulkMoneyRequestReqType = {
  transactionRequestType: string;
  transactionPurpose: string;
  transactionDescription: string;
  requesterWalletNumber: string;
  requesterMobileNumber: string;
  subMoneyRequests: Array<{
    amount: {
      value: number;
      currency: string;
    };
    receiverMobileNumber: string;
    nationality?: string;
  }>;
};

export type CreateBulkMoneyRequestResType = Array<{
  mobile: string;
  requestId: string;
  isSuccess: boolean;
}>;

export type GetMoneyRequestListReqType = {
  limit: number;
  offset: number;
  onlyPending: boolean;
  requestUserRole: 'RECEIVER' | 'REQUESTER';
  requesterTerminalId?: string;
};

export type MoneyRequestItemType = {
  id: string;
  amount: {
    currency: string;
    value: number;
  };
  receiverLogo: string;
  requesterLogo: string;
  receiverNameAr: string;
  receiverNameEn: string;
  requestDateAndTime: string;
  requesterNameAr: string;
  requesterNameEn: string;
  status: string;
  payload: {
    type: string;
    id: string;
  };
};

export type GetMoneyRequestListResType = {
  moneyRequests: Array<{
    title: string;
    data: MoneyRequestItemType[];
  }>;
  moneyRequestsCount: number;
};

export type ValidateContactReqType = {
  mobile: string;
};

export type ValidateContactResType = {
  isURPay: boolean;
  name?: {
    en: string;
    ar: string;
  };
  img?: string;
  tier?: string;
};
