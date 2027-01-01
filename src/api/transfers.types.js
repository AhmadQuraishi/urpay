// @flow

import {Util} from 'urpay/utils';
import type {APIResponseType, ResponseWrapper} from '../util/types';

export interface TransfersInterface {
  walletToWalletValidation(
    req: WalletToWalletValidationReqType
  ): Promise<{body: WalletToWalletValidationResType} & APIResponseType>;

  walletToWalletExecution(
    req: WalletToWalletExecutionReqType
  ): Promise<{body: WalletToWalletExecutionResType} & APIResponseType>;

  walletToMerchantValidation(
    req: WalletToMerchantValidationReqType
  ): Promise<{body: WalletToMerchantValidationResType} & APIResponseType>;

  walletToMerchantExecution(
    req: WalletToMerchantExecutionReqType
  ): Promise<{body: WalletToMerchantExecutionResType} & APIResponseType>;

  walletToMobileValidation(
    req: WalletToMobileValidationReqType
  ): Promise<{body: WalletToMobileValidationResType} & APIResponseType>;

  walletToMobileExecution(
    req: WalletToMobileExecutionReqType
  ): Promise<{body: WalletToMobileExecutionResType} & APIResponseType>;

  transactionHistory(
    req: TransactionHistoryReqType
  ): Promise<{body: TransactionHistoryResType} & APIResponseType>;

  transactionDetails(
    req: TransactionDetailsReqType
  ): Promise<{body: TransactionDetailsResType} & APIResponseType>;
  cardTransactionDetails(
    req: CardTransactionDetailsReqType
  ): Promise<{body: CardTransactionDetailsResType} & APIResponseType>;
  moneyGift(
    req: MoneyGiftReqType
  ): Promise<{body: MoneyGiftResType} & APIResponseType>;

  walletToBankValidation(
    req: WalletToBankValidateReqType
  ): Promise<{body: WalletToBankValidateResType} & APIResponseType>;

  walletToBankExecute(
    req: WalletToBankExecuteReqType
  ): Promise<{body: WalletToBankExecuteResType} & APIResponseType>;

  ipsWalletToBankExecute(
    req: IpsWalletToBankExecuteReqType
  ): Promise<{body: IpsWalletToBankExecuteResType} & APIResponseType>;

  WalletCashbackMonthly(
    req: GetWalletCashbackMonthlyReqType
  ): Promise<{body: GetWalletCashbackMonthlyResType} & APIResponseType>;
  WalletCashbackSummary(
    req: GetWalletCashbackSummaryReqType
  ): Promise<{body: GetWalletCashbackSummaryResType} & APIResponseType>;
  referralGiftsHistory(
    req: referralGiftsHistoryReqType
  ): Promise<referralGiftsHistoryResType>;
  referralCodeGenerate(
    req: IReferralCodeGenerateReq
  ): Promise<IReferralCodeGenerateRes>;
  getActiveCampaignDetails(
    req: IGetActiveCampaignDetailsReq
  ): Promise<IGetActiveCampaignDetailsRes>;
  getCashbackListInquiry(): Promise<APIResponseType>;
}

export type WalletToWalletValidationReqType = {
  amt: number,
  currency: string,
  consumerId: string,
  paymentType: string,
  sourceWalletNum: string,
  targetWalletNum: string,
};

export type WalletToWalletValidationResType = {
  feeCategory: string,
  feeAmt: {value: number, currency: string},
  percentage?: number,
  paymentType: string,
  vatAmt: {value: number, currency: string},
}[];

export type WalletToWalletExecutionReqType = {
  amt: number,
  currency: string,
  paymentDescription: string,
  paymentPurposeCode: string,
  paymentType: string,
  sourceWalletNum: string,
  targetWalletNum: string,
};

export type WalletToWalletExecutionResType = {
  newBalance: {value: number, currency: string},
  transactionId: string,
};

export type WalletToMerchantValidationReqType = {
  amt: number,
  currency: string,
  consumerId: number,
  paymentType: string,
  sourceWalletNum?: string,
  targetTerminalId: number,
  qrType: string,
};

export type WalletToMerchantValidationResType = {
  feeCategory: string,
  feeAmt: {value: number, currency: string},
  percentage?: number,
  paymentType: string,
  vatAmt: {value: number, currency: string},
}[];

export type WalletToMerchantExecutionReqType = {
  amt: number,
  currency: string,
  paymentDescription: string,
  paymentPurposeCode: string,
  paymentType: string,
  sourceWalletNum: string,
  targetTerminalId: number,
};

export type WalletToMerchantExecutionResType = {
  newBalance: {value: number, currency: string},
  transactionId: string,
};

export type WalletToMobileValidationReqType = {
  amt: number,
  currency: string,
  paymentType: string,
  sourceWalletNum: string,
  targetMobileNum: number,
};

export type WalletToMobileValidationResType = {
  feeCategory: string,
  feeAmt: {value: number, currency: string},
  percentage?: number,
  paymentType: string,
  vatAmt: {value: number, currency: string},
}[];

export type WalletToMobileExecutionReqType = {
  amt: number,
  currency: string,
  paymentDescription: string,
  paymentPurposeCode: string,
  paymentType: string,
  sourceWalletNum: string,
  targetMobileNum: number,
};

export type WalletToMobileExecutionResType = {
  newBalance: {value: number, currency: string},
  transactionId: string,
};

export type TransactionHistoryReqType = {
  walletNum: string,
  offset: number,
  limit: number,
  dateFrom?: string,
  dateTo?: string,
  type?: string,
  sign?: string,
  vpan?: string,
  targetBenificiaryId: string,
  externalTransactionStatus: string,
  transactionRequestType: string,
  isInternationalTransactionsRequired: Boolean,
  cardProduct?: string,
  serviceType?: string,
  includeServiceType?: Boolean,
  transactionCategory?: string,
};

export type TransactionHistoryEnrichedReqType = {
  dateFrom?: string,
  dateTo?: string,
  isSplittable?: boolean,
  limit: number,
  offset: number,
  transactionRequestType?: string,
  transactionType?: 'CREDIT' | 'DEBIT',
  vpan?: string,
  walletNumber: string,
};

export type TransactionHistoryEnrichedResType = {
  transactionsCount: number,
  transactions: {
    MCC?: string,
    amount: {
      currency: string,
      value: number,
    },
    billNumber?: string,
    billerId?: string,
    billerName?: string,
    billingAccount?: string,
    cardMerchantName?: string,
    cardSuffix?: string,
    cashbackDetails?: {
      cashbackAmount: {
        currency: string,
        value: string,
      },
      cashbackPercentage: string,
    },
    counterpartBeneficiaryId?: string,
    counterpartBeneficiaryName?: string,
    counterpartIBAN?: string,
    counterpartMobileNumber?: string,
    counterpartPartyImage?: string,
    counterpartPartyNameAr?: string,
    counterpartPartyNameEn?: string,
    externalTransactionId?: string,
    feeAmount?: {
      currency: string,
      value: number,
    },
    isSplittable?: boolean,
    maskedPAN?: string,
    originalAmount: {
      currency: string,
      value: number,
    },
    originalLocalAmount?: {
      currency: string,
      value: number,
    },
    parentTransactionReferenceNumber: string,
    remitterName?: string,
    status: string,
    transactionDateAndTime: string,
    transactionReferenceId: string,
    transactionRequestType: string,
    transactionType: 'CREDIT' | 'DEBIT',
    vatAmount?: {
      currency: string,
      value: number,
    },
    vpan?: string,
  }[],
};

export type TransactionHistoryResType = {
  id: string,
  transactionsCount: number,
  transactions: {
    amount: {
      currency: string,
      value: number,
      valueWithVatAndFee: number,
      valueWithVatAndFeeCurrency: string,
    },
    billNumber: number,
    billerId: number,
    cardSuffix: number,
    isSplittable?: boolean,
    counterpartIBAN: string,
    counterpartBeneficiaryName: string,
    counterpartMobileNumber: string,
    counterpartPartyNameAr: string,
    counterpartPartyNameEn: string,
    feeAmount: {
      currency: string,
      value: number,
    },
    parentTransactionReferenceNumber: number,
    transactionDateAndTime: string,
    transactionReferenceId: number,
    transactionRequestType: string,
    transactionType: string,
    logo?: string,
    status: 'Initiated' | string,
    vatAmount: {
      currency: string,
      value: number,
    },
    remitterName: string,
    counterpartBeneficiaryName: string,
    serviceType?: string,
  }[],
};

export type MoneyGiftReqType = {
  amount: number,
  currency: string,
  sourceWalletNumber: string,
  targetMobileNumber: string,
  transactionRequestType: string,
};

export type MoneyGiftResType = {
  transactionReferenceId: string,
};

export type TransactionDetailsReqType = {
  walletNumber: string,
  trxRefNum: string,
};

export type TransactionDetailsResType = {
  amount: {
    value: number,
    currency: string,
    valueWithVatAndFeeCurrency: string,
    valueWithVatAndFee: number,
    originalLocalValue: number,
    originalLocalCurrency: string,
  },
  billNumber: string,
  billerId: string,
  cardSuffix: string,
  maskedPAN: string,
  counterpartIBAN: string,
  counterpartMobileNumber: string,
  counterpartPartyNameAr: string,
  counterpartPartyNameEn: string,
  remitterName?: string,
  feeAmount: {
    value: number,
    currency: string,
  },
  originalAmount: {value: number, currency: string},
  parentTransactionReferenceNumber: string,
  transactionDateAndTime: string,
  transactionReferenceId: string,
  externalTransactionId?: string,
  transactionRequestType: string,
  isValidForDispute: boolean,
  claimId: string,
  transactionType: string,
  vatAmount: {
    value: number,
    currency: string,
  },
  isValidForDispute: boolean,
  isSplittable?: boolean,
  vpan: string,
  cardAcceptorLocation: string,
  cardMerchantName: string,
  transactionDescription: string,
  counterpartBeneficiaryName: string,
};

export type CardTransactionDetailsReqType = {
  transactionReferenceNumber: string,
  walletNumber: string,
};

export type CardTransactionDetailsResType = {
  transaction: {
    MCC: string,
    acquirerCountry: string,
    acquirerFinancialEntity: string,
    amount: {
      currency: string,
      value: number,
      valueWithVatAndFeeCurrency: string,
      valueWithVatAndFee: number,
      originalLocalValue: number,
      originalLocalCurrency: string,
    },
    billNumber: string,
    billerId: string,
    cardAcceptorLocation: string,
    cardMerchantName: string,
    cardSuffix: string,
    cashbackDetails: {
      cashbackAmount: {
        currency: string,
        value: number,
      },
      cashbackPercentage: number,
    },
    counterpartBeneficiaryId: string,
    counterpartIBAN: string,
    counterpartMobileNumber: string,
    counterpartPartyImage: string,
    counterpartPartyNameAr: string,
    counterpartPartyNameEn: string,
    externalTransactionId: string,
    feeAmount: {
      currency: string,
      value: number,
    },
    isValidForDispute: true,
    claimId: string,
    maskedPAN: string,
    originalAmount: {
      currency: string,
      value: number,
    },
    originalLocalAmount: {
      currency: string,
      value: number,
    },
    parentTransactionReferenceNumber: string,
    remitterName: string,
    status: string,
    tokenRequesterId: string,
    transactionDateAndTime: string,
    transactionDescription: string,
    transactionReferenceId: string,
    transactionRequestType: string,
    transactionType: string,
    vatAmount: {
      currency: string,
      value: number,
    },
    vpan: string,
  },
};

export type WalletToBankValidateReqType = {
  amount: number,
  currency: string,
  sourceWalletNumber: string,
  transactionRequestType: string,
  sendAmountIncludingFees: boolean,
  beneficiaryId: string,
  notes?: string,
};

export type WalletToBankValidateResType = {
  category: string,
  feeAmt: {value: number, currency: string},
  percentage?: number,
  paymentType: string,
  mode: string,
  isVisible: boolean,
  vatAmt: {value: number, currency: string},
  totalAmountToCollect?: string,
  isIPS: boolean,
}[];

export type WalletToBankExecuteReqType = {
  amount: number,
  currency: string,
  sourceWalletNumber: string,
  transactionRequestType: string,
  transactionDescription: string,
  transactionPurpose: string,
  beneficiaryId: string,
};

export type WalletToBankExecuteResType = {
  txnRef: string,
  bankTxnId: string,
  transactionStatus: string,
};

export type IpsWalletToBankExecuteReqType = {
  amount: number,
  currency: string,
  sourceWalletNumber: string,
  beneficiaryId: string,
  transactionPurpose: string,
  transactionDescription?: string,
};

export type IpsWalletToBankExecuteResType = {
  txnRef: string,
  newBalance?: {value: number, currency: string},
  transactionStatus: string,
};

export type GetWalletCashbackMonthlyReqType = {
  walletId: string,
};

export type GetWalletCashbackMonthlyResType = {
  monthlyCashback: {},
  totalCashbackAmount: number,
};
export type GetWalletCashbackSummaryReqType = {
  walletId: string,
};

export type GetWalletCashbackSummaryResType = {
  totalCashbackAmount: 0,
};

export type referralGiftsHistoryReqType = {
  latestOnly: boolean,
  limit: number,
  offset: number,
  viewTierConfigurations: boolean,
};

export type CampaignTierConfiguration = {
  productTierCode: (typeof Util.Constants.PRODUCT_TIER_CODES)[number],
  productTierId: string,
  refereeAllowed: boolean,
  refererAllowed: boolean,
};

export type referralGiftsHistoryResType = {
  campaigns: [
    {
      available: boolean,
      campaignDescriptionAr: string,
      campaignDescriptionEn: string,
      campaignEndDate: string,
      campaignId: string,
      campaignStartDate: string,
      participated: string,
      refererGiftsAmount: number,
      refererGiftsCount: number,
      campaignTierConfigurations: CampaignTierConfiguration[] | null,
      campaignType: 'ARB_INVITATION' | 'INVITATION',
    }
  ],
  count: number,
  totalParentOnlyGiftsAmount: number,
  totalParentOnlyGiftsCount: number,
  totalRefererGiftsAmount: number,
  totalRefererGiftsCount: number,
  totalRefererOnlyGiftsAmount: number,
  totalRefererOnlyGiftsCount: number,
};

export type IReferralCodeGenerateReq = {
  purpose: string,
};

export type IReferralCodeGenerateRes = ResponseWrapper<{
  referralCode: string,
}>;

export type IGetActiveCampaignDetailsReq = {
  transactionType: string,
};

export type IGetActiveCampaignDetailsRes = ResponseWrapper<{
  cashbackCampaign: {
    campaignId: string,
    campaignNameAr: string,
    campaignNameEn: string,
    campaignTransactionType: string,
    campaignType: string,
    cashbackPercentage: number,
    cashbackReceiver: string,
    createAndUpdateDetails: {
      approveDate: string,
      approveUser: string,
      createDate: string,
      createUser: string,
      updateDate: string,
      updateUser: string,
    },
    endDate: string,
    isActive: boolean,
    onHoldBudget: number,
    refereeCashbackAmount: number,
    refererCashbackAmount: number,
    remainingBudget: string,
    startDate: string,
    totalBudget: string,
  },
}>;
export type IGetIVRCallStatusReq = {
  bulkId: string,
};

export type IGetIVRCallStatusRes = {
  statusCode: string,
};

export type PurposeOfTransferReqType = {
  beneficiaryId: string,
};

export type PurposeOfTransferResType = {
  purposeOfTransfer: string,
  transactionAmount: {
    currency: String,
    value: String,
  },
  transactionId: string,
  transactionRequestType: string,
};

export type PurposeOfTransferListReqType = {
  country: string,
  currency: string,
  deliveryOption: string,
  mtoType: string,
};
