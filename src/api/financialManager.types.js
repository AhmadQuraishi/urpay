// @flow
import type {APIResponseType} from '../util/types';

export interface FinancialManagerInterface {
  getAggregatedBalancessData(
    req: getAggregatedBalancessDataReqType
  ): Promise<{body: any} & APIResponseType>;
  getConnectedAccountsList(
    req: getConnectedAccountsReqType
  ): Promise<{body: any} & APIResponseType>;
  getAggregatedLiabilitiesData(
    req: getAggregatedLiabilitiesDataReqType
  ): Promise<{body: any} & APIResponseType>;
  getLiabilitiesDetailsData(
    req: getLiabilitiesDetailsDataReqType
  ): Promise<{body: any} & APIResponseType>;
  getAnalyticsData(
    req: getAnalyticsDataReqType
  ): Promise<{body: any} & APIResponseType>;
}

export type getAggregatedBalancessDataReqType = {
  walletNumber: string,
  aggregateLevel: string,
  currencies: string,
  paspIds: string,
  urpayAccountIds: string,
};

export type getConnectedAccountsReqType = {
  limit: number,
  offset: number,
  walletNumber: string,
  accountNumber: string,
  accountSubType: string,
  currency: string,
  paspName: string,
};

export type getAggregatedLiabilitiesDataReqType = {
  currencies: Array<String>,
  paspIds?: Array<String>,
  urpayAccountIds?: Array<String>,
};

export type getLiabilitiesDetailsDataReqType = {
  currencies: Array<String>,
  paspIds?: Array<String>,
  urpayAccountIds?: Array<String>,
};

export type getAnalyticsDataReqType = {
  currencies: Array<String>,
  fillMissingIntervalsGaps: boolean,
  fromDate?: string,
  paspIds?: Array<String>,
  toDate: string,
  urpayAccountIds?: Array<String>,
  view?: string,
};

export type getTransactionsListReq = {
  currencies: string[],
  fromDate?: string,
  toDate?: string,
  isLastN?: boolean,
  lastN?: boolean,
  limit: number,
  offset: number,
  paspIds?: string[],
  paspName: string,
  sortByList?: string[],
  sortDirectionList?: string[],
  subTransactionTypes?: string[],
  transactionTypes?: string[],
  urpayAccountIds?: string[],
};

export type getTransactionsLookUpReq = {
  lookupGroupType?: string,
};
export type getTransactionDetailsReq = {
  transactionId?: string,
};
