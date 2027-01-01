import {APIResponseT} from 'src/api/index.types';

export type HoiUtilityCountriesInquiryReqType = {
  limit: number;
  offset: number;
};

export type HoiUtilityOperatorsInquiryReqType = {
  countryIsoCode: string;
  limit: number;
  offset: number;
};

export type HoiUtilityProductsInquiryReqType = {
  limit: number;
  offset: number;
  operatorId: string;
  paymentOption?: string;
  supportAccountInquiry?: boolean;
  type?: string;
};

export type HoiUtilityAmountType = {
  currency: string;
  value: number;
};

export type HoiUtilityAccountInquiryReqType = {
  productId: string;
  operatorId: string;
  transactionRequiredFields?: Record<string, string>;
  receiverRequiredFields?: Record<string, string>;
  walletNumber: string;
};

export type HoiUtilityTransactionExecuteReqType = {
  amount: HoiUtilityAmountType;
  originalAmount?: HoiUtilityAmountType;
  paymentCurrencyType: string;
  productId: string;
  providerName?: string;
  transactionRequiredFields: Record<string, string>;
  receiverRequiredFields: Record<string, string>;
  fees?: HoiUtilityAmountType;
  conversionRate?: number;
  walletNumber: string;
}

export type HoiUtilityCountryType = {
  callingCodesJson?: string;
  continentName?: string;
  countryIsoCode?: string;
  countryName?: string;
  currencyCode?: string;
  currencyName?: string;
  currencySymbol?: string;
  dialingRulesJson?: string;
  flagImage?: string;
  id?: string;
  regionsJson?: string;
};

export type HoiUtilityCountriesInquiryResType = {
  count?: number;
  countries?: HoiUtilityCountryType[];
};

export type HoiUtilityOperatorType = {
  countryIsoCode?: string;
  id?: string;
  logoUrl?: string;
  name?: string;
};

export type HoiUtilityOperatorsInquiryResType = {
  count?: number;
  operators?: HoiUtilityOperatorType[];
};

export type HoiUtilityProductType = {
  allowedPaymentOptionsJson?: string;
  commissionRate?: number;
  conversionRate?: number;
  currency?: string;
  description?: string;
  destinationCurrency?: string;
  fees?: number;
  id?: string;
  maxAmount?: number;
  maxDestinationAmount?: number;
  minAmount?: number;
  minDestinationAmount?: number;
  name?: string;
  operatorId?: string;
  paymentCurrencyType?: string;
  receiverRequiredFieldsJson?: string;
  serviceType?: string;
  supportAccountInquiry?: boolean;
  taxAmount?: number;
  taxRate?: number;
  taxType?: string;
  termsAndConditions?: string;
  transactionRequiredFieldsJson?: string;
  type?: string;
  usageInstructions?: string;
  validitiesJson?: string;
};

export type HoiUtilityProductsInquiryResType = {
  count?: number;
  products?: HoiUtilityProductType[];
};

export type HoiUtilityAccountInquiryResType = {
  originalAmountDue?: HoiUtilityAmountType;
  localAmountDue?: HoiUtilityAmountType;
  conversionRate?: string | number;
  fees?: HoiUtilityAmountType;
  internalFees?: HoiUtilityAmountType;
  issueDate?: string;
  dueDate?: string;
  customerReference?: string;
  totalLocalAmountDue?: HoiUtilityAmountType;
};

export type HoiUtilityTransactionExecuteResType = {
  transactionReferenceNumber?: string;
  transactionStatus?: string;
  transactionDateTime?: string;
};

export interface HoiBillsInterface {
  getHoiUtilityCountries(
    req: HoiUtilityCountriesInquiryReqType
  ): APIResponseT<HoiUtilityCountriesInquiryResType>;

  getHoiUtilityOperators(
    req: HoiUtilityOperatorsInquiryReqType
  ): APIResponseT<HoiUtilityOperatorsInquiryResType>;

  getHoiUtilityProducts(
    req: HoiUtilityProductsInquiryReqType
  ): APIResponseT<HoiUtilityProductsInquiryResType>;

  hoiUtilityAccountInquiry(
    req: HoiUtilityAccountInquiryReqType
  ): APIResponseT<HoiUtilityAccountInquiryResType>;

  hoiUtilityTransactionExecute(
    req: HoiUtilityTransactionExecuteReqType
  ): APIResponseT<HoiUtilityTransactionExecuteResType>;
}
