// @flow
import type {APIResponseType} from '../util/types';

export interface TransFastInterface {
  getTransFastPayerIds(
    req: TransFastPayerIdReqType
  ): Promise<{body: any} & APIResponseType>;

  getTransFastRequiredFields(
    req: TransFastRequiredFieldsReqType
  ): Promise<{body: TransFastRequiredFieldsResType} & APIResponseType>;

  getTransFastBanks(
    req: TransFastBanksReqType
  ): Promise<{body: TransFastBanksResType} & APIResponseType>;

  getTransFastBranches(
    req: TransFastBranchesReqType
  ): Promise<{body: TransFastBranchesResType} & APIResponseType>;

  getTransFastCities(
    req: TransFastCitiesReqType
  ): Promise<{body: TransFastCitiesResType} & APIResponseType>;

  getTransFastPriceEstimate(
    req: GetTransFastPriceEstimateReqType
  ): Promise<{body: GetTransFastPriceEstimateResType} & APIResponseType>;

  validateTransFastTransfer(
    req: ValidateTransFastTransferReqType
  ): Promise<{body: ValidateTransFastTransferResType} & APIResponseType>;

  executeTransFastTransfer(
    req: ExecuteTransFastTransferReqType
  ): Promise<{body: ExecuteTransFastTransferResType} & APIResponseType>;

  getTransFastTransactionDetails(
    req: TransFastTransactionDetailsReqType
  ): Promise<{body: TransFastTransactionDetailsResType} & APIResponseType>;

  cancelTransFastTransfer(
    req: CancelTransFastTransferReqType
  ): Promise<{body: CancelTransFastTransferResType} & APIResponseType>;

  amendTransFastTransaction(
    req: AmendTransFastTransactionReqType
  ): Promise<{body: AmendTransFastTransactionResType} & APIResponseType>;
}

export type TransFastPayerIdReqType = {
  countryisocode: string,
  cityid: string,
  paymentmodeid: string,
  sourcecurrencyisocode: string,
  receivecurrencyisocode: string,
  BankID: string,
};

export type TransFastRequiredFieldsReqType = {
  receiverCountryIsoCode: string,
  receiverCurrencyIsoCode: string,
  deliveryOption: string,
  receiverBankId: string,
  payerId?: string,
};

export type TransFastRequiredFieldsResType = {
  transfast: {
    displayOrder: number,
    fieldDataType: string,
    fieldDescriptionAr: string,
    fieldDescriptionEn: string,
    fieldName: string,
    fieldRegion: string,
    fieldValidation: string,
    identifierFieldName: string,
    isIdentifier: string,
    maxLength: number,
    maxValue: number,
    minLength: number,
    minValue: number,
    mtoFieldName: string,
    allowableValues: {
      code: string,
      nameAr: string,
      nameEn: string,
    }[],
  }[],
};

export type TransFastBanksReqType = {
  countryisocode: string,
};

export type TransFastBanksResType = {
  TotalCount: number,
  Banks: {Id: string, Name: string}[],
};

export type TransFastCitiesReqType = {
  CountryIsoCode: string,
  CityId: string,
  BankId: string,
};

export type TransFastCitiesResType = {
  TotalCount: number,
  Cities: {Id: string, Name: string}[],
};

export type TransFastBranchesReqType = {
  CityId: string,
  BankId: string,
};

export type TransFastBranchesResType = {
  Branches: {Id: string, Name: string}[],
};

export type GetTransFastPriceEstimateReqType = {
  receiveCountry: string,
  deliveryOption: string,
  receiveCurrency: string,
  sendAmount: number,
  receiveAmount: number,
  promoCode: string,
};

export type GetTransFastPriceEstimateResType = {
  vat: number,
  estimatedExchangeRate: number,
  validExchangeRate: number,
  sendAmounts: {
    sendAmount: number,
    sendCurrency: string,
    totalSendFees: number,
    totalDiscountAmount: number,
    totalSendTaxes: number,
    totalAmountToCollect: number,
    markupFees: number,
  },
  receiveAmounts: {
    payoutCurrency: string,
    totalReceiveFees: number,
    totalReceiveTaxes: number,
    totalReceiveAmount: number,
    totalReceiveAmountIncludeFees: number,
  },
};

export type ValidateTransFastTransferReqType = {
  sourceConsumerId: string,
  sourceWalletNumber: string,
  deliveryOption: string,
  sendAmount: number,
  sendOriginalAmount: number,
  sendAmountIncludingFees: boolean,
  transactionRequestType: string,
  promoCode: string,
  purposeOfTransaction: string,
  receiveCountry: string,
  beneficiaryId: string,
  amlTransactionCheckId: string,
  referralCode: string,
  remarks: string,
  receiveCurrency: string,
  receiveAmount: number,
  isGlobalWallet?: Boolean,
  transactionScreeningRequestBody?: any,
  vCashAmount?: number,
};

export type ValidateTransFastTransferResType = {
  sourceConsumerId: string,
  sendAmount: number,
  markupFees: number,
  feesVat: number,
  mtoAmount: number,
  mtoFees: number,
  totalFees: number,
  mtoRate: number,
  urpayRate: number,
  receiveAmount: number,
  receiveAmountIncludingFees: number,
  sendAmountIncludingFees: boolean,
  sourceWalletNumber: string,
  remarks: string,
  transactionRequestType: string,
  promoCode: string,
  deliveryOption: string,
  receiveCountry: string,
  receiveCurrency: string,
  purposeOfTransaction: string,
  beneficiaryId: string,
  amlTransactionCheckId: string,
  referralCode: string,
};

export type ExecuteTransFastTransferReqType = {
  sourceConsumerId: string,
  sendAmount: number,
  markupFees: number,
  feesVat: number,
  mtoAmount: number,
  mtoFees: number,
  totalFees: number,
  mtoRate: number,
  urpayRate: number,
  receiveAmount: number,
  receiveAmountIncludingFees: number,
  sendAmountIncludingFees: boolean,
  sourceWalletNumber: string,
  remarks: string,
  transactionRequestType: string,
  promoCode: string,
  deliveryOption: string,
  receiveCountry: string,
  receiveCurrency: string,
  purposeOfTransaction: string,
  beneficiaryId: string,
  amlTransactionCheckId: string,
  referralCode: string,
  isGlobalWallet?: Boolean,
};

export type ExecuteTransFastTransferResType = {
  TotalAmount?: number,
  vCashAmount?: number,
  netAmount?: {
    value?: number,
    currency?: string,
  },
};

export type TransFastTransactionDetailsReqType = {
  transactionReferenceNumber: string,
  walletNumber: string,
};

export type TransFastTransactionDetailsResType = {};

export type CancelTransFastTransferReqType = {
  externalTransactionReferenceId: string,
  reversalReason: string,
  transactionReferenceId: string,
};

export type CancelTransFastTransferResType = {};

export type TransFastResolveTransferReqType = {
  consumerId: String,
  externalTransactionId: string,
  mtoType: String,
  purposeOfTransaction: String,
  transactionReferenceNumber: String,
  walletNumber: String,
  receiver: {
    fullName: String,
    nationality: String,
    countryOfBirth: String,
    cityOfBirth: String,
    dateOfBirth: String,
  },
};

export type TransFastAdditionalInfoResType = {
  isWaitingForMto: boolean,
  transactionAdditionalInfo: {
    consumerId: string,
    creationTimestamp: string,
    extractionTimestamp: string,
    id: string,
    mtoReferenceId: string,
    mtoType: string,
    processingStatus: string,
    purposeOfTransaction: string,
    receiver: {
      cityOfBirth: string,
      countryOfBirth: string,
      countryOfResidence: string,
      dateOfBirth: string,
      firstName: string,
      lastName: string,
      middleName: string,
      mobile: string,
      nationality: string,
      occupation: string,
      thirdName: string,
    },
    sender: {
      cityOfBirth: string,
      countryOfBirth: string,
      dateOfBirth: string,
      firstName: string,
      lastName: string,
      middleName: string,
      mobile: string,
      nationality: string,
      occupation: string,
      receiverRelationship: string,
      thirdName: string,
    },
    transactionId: string,
    walletNumber: string,
  },
};

export type AmendTransFastTransactionReqType = {
  beneficiaryId: string,
  sourceWalletNumber: string,
  transactionReferenceNumber: string,
  receiverInfo: {
    FirstName: string,
    SecondName: string,
    LastName: string,
    SecondLastName: string,
  },
  transactionInfo: {},
};

export type AmendTransFastTransactionResType = {};
