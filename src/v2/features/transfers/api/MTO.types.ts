/**
 * MTO API Types
 *
 * Dedicated types for MTO / H2H related endpoints.
 * Completely independent from `Beneficiaries.types`.
 */

export type GetMTOsOffersReqType = {
  countryCode: string;
  currency: string;
  deliveryOption: string;
};

export type GetMTOsOffersResType = {
  mtoOffers?: unknown[];
  mtos?: string[];
};

export type GetSupportedMTOsReqType = {
  countryCode: string;
  currency: string;
  deliveryOption: string;
  journeyType: string;
  bankCode?: string;
};

export type GetSupportedMTOsResType = {
  mtos: string[];
  mtosMetadata?: unknown;
  defaultMto?: string;
};

export type GetCurrencyMappingReqType = {
  isoCode: string;
  mappedCode: string;
  mtoType: 'H2H' | 'MoneyGram';
};

export type GetCurrencyMappingResType = {
  isoCode: string;
  mappedCode: string;
  mtoType: 'H2H' | 'MoneyGram';
};

export type GetH2HRequiredFieldsReqType = {
  bankId: string;
  country: string;
  deliveryOption: string;
  mtoType: 'H2H' | 'MoneyGram';
};

export type GetH2HRequiredFieldsResType = {
  requiredFields: Array<{
    allowableValues?: Array<{
      displayOrder: number;
      valueCode: string;
      valueDescriptionAr: string;
      valueDescriptionEn: string;
    }>;
    displayOrder: number;
    fieldDataType: 'date' | 'list' | 'number' | 'text';
    fieldDescriptionAr: string;
    fieldDescriptionEn: string;
    fieldMaxSize: string;
    fieldMinSize: string;
    fieldName: string;
    fieldValidation: string;
  }>;
};

export type GetUnifiedBeneficiaryMtoFieldsReqType = {
  isDisplayed: boolean;
  mtoTypes: string[];
};

export type GetUnifiedBeneficiaryMtoFieldsResType = Record<string, unknown>;

/**
 * Cashback List Inquiry API Types
 */
/**
 * Transfast Required Fields API Types
 */
export type GetTransfastFieldsReqType = {
  country: string;
  currency: string;
};

export type GetTransfastFieldsResType = any[];

/**
 * H2H Required Fields API Types (from banks-required-fields endpoint)
 */
export type GetH2HFieldsReqType = {
  country: string;
  currency: string;
};

export type GetH2HFieldsResType = any[];

/**
 * MoneyGram Required Fields API Types
 */
export type GetMoneygramFieldsReqType = {
  country: string;
  currency: string;
};

export type GetMoneygramFieldsResType = any[];

/**
 * Cashback List Inquiry API Types
 */
export type GetCashbackListInquiryReqType = {
  transactionRequestType: string;
};

export type GetCashbackListInquiryResType = {
  cashbacks?: Array<{
    minimumTransferSlabAmount?: number;
    maximumTransferSlabAmount?: number;
    cashbackPercentage?: number;
    cashbackAmount?: {
      value: number;
      currency: string;
    };
    capMaximumLimit?: number;
    transactionRequestType: string | string[];
  }>;
};
