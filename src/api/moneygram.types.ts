// @flow
import type {APIResponseType} from '../util/types';

export interface MoneyGramsInterface {
  getMoneyGramBeneficiaryDynamicFields(
    req: GetMoneyGramBeneficiaryDynamicFieldsReqType
  ): Promise<
    {body: GetMoneyGramBeneficiaryDynamicFieldsResType} & APIResponseType
  >;
  getMoneyGramLookup(
    req: GetMoneyGramLookupReqType
  ): Promise<{body: GetMoneyGramLookupResType} & APIResponseType>;
  validateMoneyGramTransfer(
    req: ValidateMoneyGramTransferReqType
  ): Promise<{body: ValidateMoneyGramTransferResType} & APIResponseType>;
  executeMoneyGramTransfer(
    req: ExecuteMoneygramReqType
  ): Promise<{body: ExecuteMoneygramRestype} & APIResponseType>;
  getMoneygramDetails(
    req: GetMoneyGramDetailsReqType
  ): Promise<{body: GetMoneyGramDetailsResType} & APIResponseType>;
  canelMoneygram(
    req: CancelMoneygramReqType
  ): Promise<{body: CancelMoneygramResType} & APIResponseType>;
  amendMoneygram(
    req: AmendMoneygramReqType
  ): Promise<{body: AmendMoneygramResType} & APIResponseType>;
  resolveMoneygram(
    req: ResolveMoneygramReqType
  ): Promise<{body: ResolveMoneygramResType} & APIResponseType>;
  feesInquiry(
    req: FeesInquiryReqType
  ): Promise<{body: FeesInquiryResType} & APIResponseType>;
  excuteAMLTrnasactionCheck(
    ExcuteAMLTrnasactionCheckReqType
  ): Promise<{body: ExcuteAMLTrnasactionCheckResType} & APIResponseType>;
  estimatePrice(
    EstimatePriceReqType
  ): Promise<{body: EstimatePriceResType} & APIResponseType>;
  estimatePriceV2(
    EstimatePriceReqTypeV2
  ): Promise<{body: EstimatePriceResTypeV2} & APIResponseType>;
  getMoneyGramRewardsDetails(
    getMoneyGramRewardsDetailsReqType
  ): Promise<{body: getMoneyGramRewardsDetailsResType} & APIResponseType>;
  getMoneyGramRewardsRedemptionID(
    getMoneyGramRewardsRedemptionIDReqType
  ): Promise<{body: getMoneyGramRewardsRedemptionIDResType} & APIResponseType>;
}

export type GetMoneyGramBeneficiaryDynamicFieldsReqType = {
  receiveCountry: string;
  deliveryOption: string;
  receiveCurrency: string;
  receiveAgentID?: string;
};
export type GetMoneyGramBeneficiaryDynamicFieldsResType = {
  xmlTag: string;
  visibility: string;
  fieldLabel: string;
  displayOrder: number;
  fieldCategory: string;
  fieldCategoryLabel: string;
  dynamic: boolean;
  fieldMax: number;
  fieldMin: number;
  dataType: string;
  enumerated: boolean;
  defaultValue: string;
  validationRegEx: string;
  arrayName: string;
  arrayLength: number;
  exampleFormat: string;
  enumeratedValues: {
    enumeratedValueInfo: {
      value: string;
      label: string;
    }[];
  };
}[];

export type GetMoneyGramLookupReqType = {
  countryCode?: string;
  returnCountriesList?: boolean;
  returnCountryCurrenciesList?: boolean;
  returnStatesList?: boolean;
  returnCurrenciesList?: boolean;
  returnDeliveryOptionsList?: boolean;
};

export type GetMoneyGramLookupResType = {
  countriesList: {
    baseReceiveCurrency?: string;
    countryCode: string;
    countryLegacyCode?: string;
    countryName?: string;
    directedSendCountry?: boolean;
    isZipCodeRequired?: boolean;
    mgDirectedSendCountry?: boolean;
    receiveActive?: boolean;
    sendActive?: boolean;
  }[];
  countryCurrenciesList: {
    agentManaged?: string;
    baseCurrency: string;
    checkDigitAlg?: string;
    countryCode: string;
    deliveryOption?: string;
    indicativeRateAvailable?: boolean;
    localCurrency: string;
    mgManaged?: string;
    receiveAgentAbbreviation?: string;
    receiveAgentId?: string;
    receiveCurrency: string;
    validationExprs?: string;
  }[];
  statesList: {
    countryCode: string;
    stateProvinceCode: string;
    stateProvinceName?: string;
  }[];
  currenciesList?: {
    currencyCode: string;
    currencyName?: string;
    currencyPrecision?: number;
  }[];
  deliveryOptionsList?: {
    deliveryOption?: string;
    deliveryOptionId: number;
    deliveryOptionName?: string;
    dssOption?: string;
  }[];
};

export type ValidateMoneyGramTransferReqType = {
  receiveAmount: number;
  beneficiaryId: string;
  sourceConsumerId?: string;
  sourceWalletNumber?: string;
  deliveryOption?: string;
  sendAmount?: number;
  sendCurrency?: string;
  senderOccupation: string;
  transactionRequestType?: 'PAY_MONEY_GRAM';
  promoCode?: string;
  referralCode?: string;
  purposeOfTransaction?: string;
  sourceOfIncome?: string;
  senderIntendedUseOfMGIServices?: string;
  destinationState?: string;
  receiveCountry?: string;
  receiveCurrency?: string;
  receiverFirstName: string;
  receiverMiddleName?: string;
  receiverLastName?: string;
  receiverLastName2?: string;
  receiverAddress?: string;
  receiverCity?: string;
  receiverPhoneNumber?: string;
  receiverDateOfBirth?: string;
  receiverCountryOfBirth?: string;
  receivercitizenship?: string;
  receiverIdNumber?: string;
  receiverIdType?: string;
  receiverIdIssuanceCountry?: string;
  receiverOccupation?: string;
  receiverRelationship?: string;
  receiverPhoneCountryCode: string;
  accountNumber: string;
  bankIdentifier: string;
  receiveAgentID?: string;
  amlTransactionCheckId: string;
  transactionScreeningRequestBody?: any;
  sendAmountIncludingFees: 'Y' | 'N';
  vCashAmount?: number;
  receiverDynamicFields?: {
    keyValuePair?: {
      fieldName?: string;
      fieldValue?: string;
    }[];
  };
};

export type ValidateMoneyGramTransferResType = {
  executeBody: any;
  token: string;
  amlId: string;
  beneficiaryId: string;
  feeInfo: {
    totalVatAmount: string;
    exchangeRateApplied: number;
    estimatedReceiveAmount?: number;
    estimatedReceiveCurrency?: string;
    estimatedExchangeRate?: number;
    validReceiveAmount?: number;
    validReceiveCurrency?: string;
    sendAmounts: {
      sendAmount: number;
      sendCurrency: string;
      totalSendFees: number;
      totalDiscountAmount: number;
      totalSendTaxes: number;
      totalAmountToCollect: number;
    };
    receiveAmounts: {
      payoutCurrency: string;
      totalReceiveFees: number;
      totalReceiveTaxes: number;
      totalReceiveAmount: number;
    };
  };
};

export type ExecuteMoneygramReqType = any;
export type ExecuteMoneygramRestype = {
  transactionReferenceId: string;
  referenceNumber: string;
  partnerConfirmationNumber: string;
  partnerName: string;
  expectedDateOfDelivery: string;
  transactionDateTime: string;
  TotalAmount?: number;
  vCashAmount?: number;
  netAmount?: {
    value?: number;
    currency?: string;
  };
};

export type GetMoneyGramDetailsReqType = {
  txnRefNum: string;
  walletNum: string;
};
export type GetMoneyGramDetailsResType = {};

export type CancelMoneygramReqType = {
  txnRef: string;
  walletNum: string;
  reason: string;
};
export type CancelMoneygramResType = {};

export type AmendMoneygramReqType = {
  walletNum: string;
  txnRef: string;
  beneficiaryId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  lastName2: string;
};
export type AmendMoneygramResType = {};

export type ResolveMoneygramReqType = {
  beneficiaryId: string;
  purposeOfTransaction: string;
  receiverCitizenship: string;
  receiverCityOfBirth: string;
  receiverCountryOfBirth: string;
  receiverDateOfBirth: string;
  receiverFatherName: string;
  receiverFirstName: string;
  receiverGrandFatherName: string;
  receiverLastName: string;
  receiverMobile: string;
  receiverOccupation: string;
  senderCitizenship: string;
  senderCityOfBirth: string;
  senderCountryOfBirth: string;
  senderDateOfBirth: string;
  senderFatherName: string;
  senderFirstName: string;
  senderGrandFatherName: string;
  senderLastName: string;
  senderMobile: string;
  senderOccupation: string;
  senderReceiverRelationship: string;
  transactionId: string;
  walletNumber: string;
};
export type ResolveMoneygramResType = {};

export type FeesInquiryReqType = {
  deliveryOption?: string;
  sendAmount?: number;
  sendCurrency?: string;
  promoCode?: string;
  receiveCountry?: string;
  receiveCurrency?: string;
};
export type FeesInquiryResType = {
  feeInfo: {
    validReceiveAmount: number;
    validReceiveCurrency: string;
    validExchangeRate: number;
    estimatedReceiveAmount: number;
    estimatedExchangeRate: number;
    totalAmount: number;
    receiveCountry: string;
    deliveryOption: string;
    receiveAmountAltered: boolean;
    revisedInformationalFee: boolean;
    deliveryOptId: string;
    deliveryOptDisplayName: string;
    mgiTransactionSessionID: string;
    sendAmountAltered: boolean;
    sendAmounts: {
      sendAmount: number;
      sendCurrency: string;
      totalSendFees: number;
      totalDiscountAmount: number;
      totalSendTaxes: number;
      totalAmountToCollect: number;
      detailSendAmounts: {
        amountType: string;
        amount: number;
        amountCurrency: string;
      }[];
    };
    receiveAmounts: {
      receiveAmount: number;
      receiveCurrency: number;
      validCurrencyIndicator: boolean;
      payoutCurrency: string;
      totalReceiveFees: number;
      totalReceiveTaxes: number;
      totalReceiveAmount: number;
      receiveFeesAreEstimated: boolean;
      receiveTaxesAreEstimated: boolean;
      detailEstimatedReceiveAmounts: {
        amountType: string;
        amount: number;
        amountCurrency: string;
      }[];
    };
  }[];
};
export type ExcuteAMLTrnasactionCheckReqType = {
  amlTransactionCheckId: string;
  transactionType: string;
  sendAmount: number;
  sendCurrency: string;
  counterCountry: string;
  senderInfo: {
    walletNumber: string;
  };
  receiverInfo: {
    benificaryId: string;
    relationship: string;
    nickname: string;
    firstNameMG: string;
    lastNameMG: string;
    type: string;
    nameInLocalTransfer: string;
    fatherName: string;
    grandFatherName: string;
    mobileNumber: string;
    country: string;
    currency: string;
    iban: string;
    bankCode: string;
    branchCode: string;
    address: string;
    city: string;
    dateOfBirth: string;
    countryOfBirth: string;
    citizenship: string;
    purposeOfTransaction: string;
    idType: string;
    idNumber: string;
    idIssuanceCountry: string;
    occupation: string;
    intendedUse: string;
    fieldValues: string;
  };
  amlExtraData?: Record<string, unknown>;
};
export type ExcuteAMLTrnasactionCheckResType = {
  amlSecurityToken: string;
  amlTransactionCheckId: string;
  transactionType: string;
  sendAmount: number;
  sendCurrency: string;
  counterCountry: string;
  senderInfo: {
    walletNumber: string;
  };
  receiverInfo: {
    benificaryId: string;
    nickname: string;
    firstNameMG: string;
    lastNameMG: string;
    type: string;
    nameInLocalTransfer: string;
    fatherName: string;
    grandFatherName: string;
    mobileNumber: string;
    country: string;
    currency: string;
    iban: string;
    bankCode: string;
    branchCode: string;
    address: string;
    city: string;
    dateOfBirth: string;
    countryOfBirth: string;
    citizenship: string;
    purposeOfTransaction: string;
    idType: string;
    idNumber: string;
    idIssuanceCountry: string;
    occupation: string;
    intendedUse: string;
    fieldValues: string;
  };
};

export type EstimatePriceReqType = {
  receiveCountry: string;
  deliveryOption: string;
  receiveCurrency: string;
  receiveAmount: number;
  promoCode: string;
};

export type EstimatePriceReqTypeV2 = {
  receiveCountry: string;
  deliveryOption: string;
  receiveCurrency: string;
  sendAmount: number;
  promoCode: string;
};

export type EstimatePriceResType = {
  vat: number;
  estimatedExchangeRate: number;
  validExchangeRate: number;
  sendAmounts: {
    sendAmount: number;
    sendCurrency: string;
    totalSendFees: number;
    totalDiscountAmount: number;
    totalSendTaxes: number;
    totalAmountToCollect: number;
  };
  receiveAmounts: {
    payoutCurrency: string;
    totalReceiveFees: number;
    totalReceiveTaxes: number;
    totalReceiveAmount: number;
  };
};

export type EstimatePriceResTypeV2 = EstimatePriceReqType;
export type getMoneyGramRewardsDetailsReqType = {};
export type getMoneyGramRewardsDetailsResType = {
  campaign: {
    description: string;
    endDate: string;
    id: string; //campaign id
    name: string; //campaign name
    startDate: string;
    blueCollarMinimumAmount: number;
    whiteCollarMinimumAmount: number;
    blueCollarPartners: [
      {
        category: string;
        id: string;
        logoUrl: string;
        nameAr: string;
        nameEn: string;
        offers: [
          {
            descriptionAr: string;
            descriptionEn: string;
            expiryDays: number;
            id: string;
            value: string;
          },
        ];
      },
    ];
    whiteCollarPartners: [
      {
        category: string;
        id: string;
        logoUrl: string;
        nameAr: string;
        nameEn: string;
        offers: [
          {
            descriptionAr: string;
            descriptionEn: string;
            expiryDays: number;
            id: string;
            value: string;
          },
        ];
      },
    ];
  };
};
export type getMoneyGramRewardsRedemptionIDReqType = {
  transactionId: string;
  mgReferenceNumber: string;
  tier: 'WhiteCollar' | 'BlueCollar';
};
export type getMoneyGramRewardsRedemptionIDResType = {
  moneyGramReward: {
    redemptionId: string;
    tlcPartnerId: string;
  };
};
/**
 * type: transactionRequestType
 * status: moneygramTransactionInfo.transactionStatus
 * reference: transactionReferenceNumber,
 * date: transactionDateAndTime,
 * benefiicary: moneygramTransactionInfo.receiverFirstName & lastName
 * Amount In SAR: moneygramTransactionInfo.sendAmountInfo.sendAmount.value,
 * ---------
 * Moneygram Reference: moneygramTransactionInfo.referenceNumber,
 * delivery option, receiverCountry
 * if(we have iban), left: receiveAgentName, right: IBAN
 * receiveAmount(currency), 1SAR = exchangeRateApplied
 * Transfer Fees(SAR):sendAmountInfo.totalSendFees, VAT(SAR): sendAmountInfo.totalSendTaxes
 * Discount Applied (SAR) totalDiscountAmount
 * Reciever Fees (XXX) totalReceiveFees, Reciever Taxes (XXX) totalReceiveTaxes
 */
