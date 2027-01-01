// @flow

import type {APIResponseType} from 'src/util/types';

export interface TahweelAlrajhiInterface {
  getH2HCountries(
    req: GetH2HCountriesReqType
  ): Promise<{body: GetH2HCountriesReqType} & APIResponseType>;

  getH2HCurrencies(
    req: GetH2HCurrenciesReqType
  ): Promise<{body: GetH2HCurrenciesResType} & APIResponseType>;

  getH2HBanks(
    req: GetH2HBanksReqType
  ): Promise<{body: GetH2HBanksResType} & APIResponseType>;

  getH2HPaymentMethods(
    req: GetH2HPaymentMethodsReqType
  ): Promise<{body: GetH2HPaymentMethodsResType} & APIResponseType>;

  getH2HBankBranchesList(
    req: GetH2HBankBranchesListReqType
  ): Promise<{body: GetH2HBankBranchesListResType} & APIResponseType>;

  getH2HOfflineFxRate(
    req: GetH2HOfflineFxRateReqType
  ): Promise<{body: GetH2HOfflineFxRateResType} & APIResponseType>;

  validateH2HTransfer(
    req: ValidateH2HTransferReqType
  ): Promise<{body: ValidateH2HTransferResType} & APIResponseType>;

  executeH2HTransfer(
    req: ExecuteH2HTransferReqType
  ): Promise<{body: ExecuteH2HTransferResType} & APIResponseType>;

  getH2HPriceEstimate(
    req: GetH2HPriceEstimateReqType
  ): Promise<{body: GetH2HPriceEstimateResType} & APIResponseType>;
}

export type GetH2HCountriesReqType = {
  maximumRecords?: number,
  offset?: number,
};

export type GetH2HCountriesResType = {
  sentRecords: number,
  matchedRecords: number,
  completedFlag: 'Y' | 'N',
  countriesList: {
    countryCode: string,
    countryISOCode: string,
    countryName: string,
  }[],
};

export type GetH2HCurrenciesReqType = {
  maximumRecords?: number,
  offset?: number,
  countryCode: string,
};

export type GetH2HCurrenciesResType = {
  sentRecords: number,
  matchedRecords: number,
  completedFlag: 'Y' | 'N',
  countryCurrenciesList: {
    currencyCode: string,
    currencyISOCode: string,
    currencyName: string,
  }[],
};

export type GetH2HBanksReqType = {
  maximumRecords?: number,
  offset?: number,
  countryCode: string,
};

export type GetH2HBanksResType = {
  sentRecords: number,
  matchedRecords: number,
  completedFlag: 'Y' | 'N',
  banksList: {
    bankCode: string,
    swiftCode: string,
    routingIndex: string,
    bankName: string,
  }[],
};

export type GetH2HPaymentMethodsReqType = {
  maximumRecords?: number,
  offset?: number,
  countryCode: string,
  currencyCode: string,
  bankCode: string,
  deliveryOption: string,
};

export type GetH2HPaymentMethodsResType = {
  sentRecords: number,
  matchedRecords: number,
  completedFlag: 'Y' | 'N',
  paymentMethodsList: {
    productTypeCode: 'H2H' | 'C2C' | 'PAY',
    serviceCode: string,
    serviceName: string,
  }[],
};

export type GetH2HBankBranchesListReqType = {
  beneficiaryCountry: string,
  routingIndex: 'R' | 'B',
  routingCode: 'Y' | 'N',
  beneficiaryBankCode: string,
  maximumRecords?: number,
  offset?: number,
};

export type GetH2HBankBranchesListResType = {
  sentRecords: number,
  matchedRecords: number,
  completedFlag: 'Y' | 'N',
  routingBeneficiaryCode: string,
  bankBranchesList: {
    beneficiaryBankABI: string,
    beneficiaryBankRoutingCode: string,
    beneficiaryBankName: string,
    beneficiaryBankCAB: string,
    beneficiaryBankBranch: string,
    beneficiaryBankAddress: string,
    beneficiaryBankCity: string,
  }[],
  bankCurrenciesList: {
    currencyCode: string,
    currencyISOCode: string,
    currencyName: string,
  }[],
};

export type GetH2HOfflineFxRateReqType = {
  fromCurrency: string,
  toCurrency: string,
};

export type GetH2HOfflineFxRateResType = {
  fxRate: number,
};

export type ValidateH2HTransferReqType = {
  receiveAmount: number,
  amlTransactionCheckId: string,
  sourceAmount: {
    currency: string,
    value: number,
  },
  targetAmount: {
    currency: string,
    value: number,
  },
  sourceWalletNumber: string,
  transactionRequestType: string,
  targetBeneficiaryId?: string,
  purposeOfTransfer?: string,
  targetCountry?: string,
  sendAmountIncludingFees: boolean,
  referralCode?: string,
  isGlobalWallet?: boolean,
  vCashAmount?: number,
};

export type ValidateH2HTransferResType = {
  amlTransactionCheckId: string,
  targetAmount: {
    currency: string,
    value: number,
  },
  sourceAmount: {
    currency: string,
    value: number,
  },
  sourceWalletNumber: string,
  transactionRequestType: string,
  targetBeneficiaryId: string,
  purposeOfTransfer: string,
  targetCountry: string,
  rate: string,
  transactionID: string,
  transactionKey: string,
  fees: {
    category: 'FIXED' | 'PERCENTAGE',
    feeAmount: {
      currency: string,
      value: number,
    },
    isVisible: boolean,
    mode: 'CREDIT_LESS' | 'DEBIT_MORE',
    percentage: number,
    type: 'PARTNER' | 'PAY',
    vatAmount: {
      currency: string,
      value: number,
    },
  }[],
  totalAmountToCollect: string,
};

export type ExecuteH2HTransferReqType = {
  amlTransactionCheckId: string,
  targetAmount: {
    currency: string,
    value: number,
  },
  sourceAmount: {
    currency: string,
    value: number,
  },
  sourceWalletNumber: string,
  transactionRequestType: string,
  targetBeneficiaryId?: string,
  purposeOfTransfer?: string,
  targetCountry?: string,
  rate: string,
  transactionID: string,
  transactionKey: string,
  fees: {
    category: 'FIXED' | 'PERCENTAGE',
    feeAmount: {
      currency: string,
      value: number,
    },
    isVisible: boolean,
    mode: 'CREDIT_LESS' | 'DEBIT_MORE',
    percentage: number,
    type: 'PARTNER' | 'PAY',
    vatAmount: {
      currency: string,
      value: number,
    },
  }[],
  equivalentAmount: number,
  totalAmountToCollect: number,
};

export type GetH2HPriceEstimateReqType = {
  targetCountry: string,
  targetCurrency: string,
  sourceAmount: number,
  targetAmount: number,
  transactionRequestType: 'H2H_CASH' | 'H2H_ACCOUNT_DEPOSIT' | 'H2H_WALLET_TRANSFER',
  walletNumber: number,
};

export type GetH2HPriceEstimateResType = {
  fees: {
    category: 'FIXED' | 'PERCENTAGE',
    feeAmount: {
      currency: string,
      value: number,
    },
    isVisible: boolean,
    mode: 'CREDIT_LESS' | 'DEBIT_MORE',
    percentage: number,
    type: string,
    vatAmount: {
      currency: string,
      value: number,
    },
  }[],
  debitAmount: {
    currency: string,
    value: number,
  },
  totalCreditAmount: {
    currency: string,
    value: number,
  },
  totalDebitAmount: {
    currency: string,
    value: number,
  },
  foreignCurrencyAmount: number,
  foreignCurrency: string,
  fxRate: number,
  markupFees: number,
  foreignCurrencyAmountIncludeFees: number,
};

export type H2HCancelReqType = {
  transactionId: string,
  transactionTimestamp?: string,
  customerCancellationReason?: string,
  customerCancellationCode: string,
  reversalReason?: string,
};
export type ExecuteH2HTransferResType = {
  transactionReferenceId?: string,
  referenceNumber?: string,
  transactionDateTime?: string,
  transactionRequestType?: string,
  TotalAmount?: number,
  vCashAmount?: number,
  netAmount?: {
    value?: number,
    currency?: string,
  },
};

export type AmendH2HTransactionReq = {
  sourceWalletNumber: string,
  transactionReferenceNumber: string,
  beneficiaryName: string,
  transactionCreateDate?: string,
};
