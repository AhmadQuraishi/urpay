import API from 'urpay/api';
import {TRANSACTION_REQUEST_TYPES} from './constants';
import { IncomingTransactionsResponse, OutgoingSummaryResponse } from './types';

export const getIncomingHoldTransactions = async (
  offset: number,
  limit: number,
  walletNumber: string
): Promise<IncomingTransactionsResponse>  => {
  return await API.API_Calls.WalletManage.getIncomingHoldBalance({
    offset: offset,
    limit: limit,
    walletNumber: walletNumber,
  });
};

export const getOutgoingHoldTransactions = async (
  limit: number,
  offset: number
) => {
  return await API.API_Calls.WalletManage.getOutgoingHoldTransactions({
    limit: limit,
    offset: offset,
    transactionRequestTypes: TRANSACTION_REQUEST_TYPES,
  });
};

export const outgoingHoldBalance = async (): Promise<OutgoingSummaryResponse> => {
  return await API.API_Calls.WalletManage.getOutgoingHoldAmounts({
    transactionRequestTypes: TRANSACTION_REQUEST_TYPES,
  });
};
