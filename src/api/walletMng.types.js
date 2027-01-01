// @flow

import type {APIResponseType} from '../util/types';
import {bool} from 'yup';

export interface WalletManageInterface {
  getWalletDts(
    req: WalletManageReqType
  ): Promise<{body: WalletManageResType} & APIResponseType>;

  getTerminalDisplay(
    req: GetTerminalDisplayReqType
  ): Promise<{body: GetTerminalDisplayResType} & APIResponseType>;

  getTierDetails(
    req: GetTierDetailsReqType
  ): Promise<{body: GetTierDetailsResType} & APIResponseType>;
  getIncomingHoldBalance(
    req: GetHoldBalanceReqType
  ): Promise<{body: GetHoldBalanceResType} & APIResponseType>;

  getOutgoingHoldAmounts(
    req: GetOutgoingHoldAmountsReqType
  ): Promise<{body: GetOutgoingHoldAmountsResType} & APIResponseType>;

  getOutgoingHoldTransactions(
    req: GetOutgoingHoldTransactionsReqType
  ): Promise<{body: GetOutgoingHoldTransactionsResType} & APIResponseType>;
}

export type WalletManageReqType = {
  walletId?: string,
  invalidateCache: boolean,
};

export type WalletManageResType = {
  availableBalance: number,
  closingBalance: number,
  currency: string,
  currentBalance: number,
  holdBalance: number,
  id: string,
  isDefault: boolean,
  openingBalance: number,
  ownerPartyId: string,
  status: string,
  tierId: string,
  type: string,
  valueDate: string,
  virtualIBAN: string,
  walletNumber: string,
};

export type GetTerminalDisplayReqType = {
  terminalId: string,
};

export type GetTerminalDisplayResType = {
  merchantName: {en: string, ar: string},
  logo: string,
  terminalName: {en: string, ar: string},
};

export type GetTierDetailsReqType = {
  tierId?: string,
  allowAllTxnGroups?: boolean,
  invalidateCache?: boolean,
};
export type GetTierDetailsResType = {
  id: string,
  code: string,
  description: {en: string, ar: string},
  incomingMonthlyLimit: number,
  outgoingMonthlyLimit: number,
  outgoingDailyLimit: number,
  maxBalance: number,
  allowedTransactionGroups: {
    incomingMonthlyLimit: number,
    outgoingMonthlyLimit: number,
    transactionGroupCode: string,
    transactionGroupId: string,
  }[],
  allowedTransactionRequestTypes: {
    maxTransactionAmountLimit: number,
    minTransactionAmountLimit: number,
    transactionRequestTypeCode: string,
    transactionRequestTypeId: number,
  }[],
};

export type GetHoldBalanceReqType = {
  limit: number,
  offset: number,
  walletNumber: string,
};

export type IncomingHoldTransactionType = {
  counterpartPartyNameAr: string,
  counterpartPartyNameEn: string,
  holdAmount: {
    currency: string,
    value: number,
  },
  lockType: string,
  transactionAmount: {
    currency: string,
    value: number,
  },
  transactionDate: string,
  transactionType: string,
};

export type GetHoldBalanceResType = {
  count: number,
  holdCreditTransactions: IncomingHoldTransactionType[],
  holdCreditWallet: {
    walletAvailableBalance: number,
    walletCurrency: string,
    walletCurrentBalance: number,
  },
};

export type GetOutgoingHoldAmountsReqType = {
  transactionRequestTypes: string[],
};

export type GetOutgoingHoldAmountsResType = {
  totalDueAmount: number,
  totalUnsettledAmount: number,
};

export type GetOutgoingHoldTransactionsReqType = {
  limit: number,
  offset: number,
  transactionRequestTypes: string[],
};

export type OutgoingHoldTransactionType = {
  amount: {
    currency: string,
    value: number,
  },
  transactionRequestId: string,
  transactionRequestReason: string,
  transactionRequestType: string,
};

export type GetOutgoingHoldTransactionsResType = {
  count: number,
  pendingHoldTransactions: OutgoingHoldTransactionType[],
};
