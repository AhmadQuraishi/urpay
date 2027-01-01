// @flow
import type { APIResponseType } from 'urpay/utils/types';
import { Status as DeliveryStatus } from 'src/v2/features/cards/screens/dashboard/components/DeliveryStatusBar/controller.tsx';

export interface CardsInterface {
  getCardsDetails(
    req: GetCardsDetailsReqType
  ): Promise<{ body: GetCardsDetailsResType } & APIResponseType>;

  getCardsListInquiry(
    req: GetCardsListInquiryReqType
  ): Promise<{ body: GetCardsListInquiryResType } & APIResponseType>;

  cardManage(
    req: CardManageReqType
  ): Promise<{ body: CardManageResType } & APIResponseType>;

  getCardFee(
    req: GetCardFeeReqType
  ): Promise<{ body: GetCardFeeResType } & APIResponseType>;

  cardCancel(
    req: CardCancelReqType
  ): Promise<{ body: CardCancelResType } & APIResponseType>;

  cardClaimManage(
    req: CardClaimManageReqType
  ): Promise<{ body: CardClaimManageResType } & APIResponseType>;

  getCardDisputeReasons(
    req: GetCardDisputeReasonsReq
  ): Promise<{ body: GetCardDisputeReasonsResType } & APIResponseType>;

  cardClaimsInquiry(
    req: CardClaimsInquiryReqType
  ): Promise<{ body: CardClaimsInquiryResType } & APIResponseType>;

  cardIssuance(
    req: CardIssuanceReqType
  ): Promise<{ body: CardIssuanceResType } & APIResponseType>;

  cardIssuanceInitiate(req: CardIssuanceReqType): Promise<APIResponseType>;

  cardIssuanceValidate(
    req: CardIssuanceValidateReqType
  ): Promise<{ body: CardIssuanceValidateResType } & APIResponseType>;

  cardPinManage(
    req: CardPinManageReqType
  ): Promise<{ body: CardPinManageResType } & APIResponseType>;

  getCardsEmbossingInfo(
    req: GetCardEmbossingInfoReqType
  ): Promise<{ body: GetCardEmbossingInfoResType } & APIResponseType>;

  CardAuthParamUpdate(
    req: CardAuthParamUpdateReqType
  ): Promise<{ body: CardAuthParamUpdateResType } & APIResponseType>;

  creditCardStatusUpdateInquiry(
    req: CreditCardStatusUpdateInquiryReqType
  ): Promise<{ body: CreditCardStatusUpdateInquiryResType } & APIResponseType>;

  forexRate(
    req: ForexRateReqType
  ): Promise<{ body: ForexRateResType } & APIResponseType>;

  validateCardLoad(
    req: ValidateCardLoadReqType
  ): Promise<{ body: ValidateCardLoadResType } & APIResponseType>;

  executeCardLoad(
    req: ExecuteCardLoadReqType
  ): Promise<{ body: ExecuteCardLoadResType } & APIResponseType>;

  validateCardUnLoad(
    req: ValidateCardUnLoadReqType
  ): Promise<{ body: ValidateCardUnLoadResType } & APIResponseType>;

  executeCardUnLoad(
    req: ExecuteCardUnLoadReqType
  ): Promise<{ body: ExecuteCardUnLoadResType } & APIResponseType>;

  cardExchangeCurrency(
    req: CardExchangeCurrencyReqType
  ): Promise<{ body: CardExchangeCurrencyResType } & APIResponseType>;

  addCardAccountCurrency(
    req: AddCardAccountCurrencyReqType
  ): Promise<{ body: AddCardAccountCurrencyResType } & APIResponseType>;

  getCardAllowedCurrency(
    req: GetCardAllowedCurrencyReqType
  ): Promise<{ body: GetCardAllowedCurrencyResType } & APIResponseType>;

  getCardPendingAuth(
    req: CardPendingAuthReqType
  ): Promise<{ body: CardPendingAuthResType } & APIResponseType>;

  cardActivationInitiate(
    req: CardActivationReqType
  ): Promise<{ body: CardActivationResType } & APIResponseType>;

  getCardEligibility(
    req: getCardEligibilityReqType
  ): Promise<{ body: getCardEligibilityResType } & APIResponseType>;

  getVisaOffers(
    req: GetVisaOffersReqType
  ): Promise<{ body: GetVisaOffersResType } & APIResponseType>;

  getVisaOffersRefs(
    req: GetVisaOffersRefReqType
  ): Promise<{ body: GetVisaOffersRefsResType } & APIResponseType>;

  getUCardTransaction(
    req: getUCardTransactionReqType
  ): Promise<{ body: getUCardTransactionResType } & APIResponseType>;

  physicalCardPrintValidate(
    req: PhysicalCardPrintValidateReqType
  ): Promise<{ body: PhysicalCardPrintValidateResType } & APIResponseType>;

  physicalCardPrintExecute(
    req: PhysicalCardPrintExecuteReqType
  ): Promise<{ body: PhysicalCardPrintExecuteResType } & APIResponseType>;

  getVCOFSubscriptions(
    req: GetVCOFSubscriptionsReqType
  ): Promise<{ body: GetVCOFSubscriptionsResType } & APIResponseType>;

  resumeVCOFSubscription(
    req: UpdateVCOFSubscriptionReqType
  ): Promise<{ body: UpdateVCOFSubscriptionResType } & APIResponseType>;

  stopVCOFSubscription(
    req: UpdateVCOFSubscriptionReqType
  ): Promise<{ body: UpdateVCOFSubscriptionResType } & APIResponseType>;

  authorizeNFC(
    req: AuthorizeNFCReqType
  ): Promise<{ body: AuthorizeNFCResType } & APIResponseType>;

  linkingValidate(
    req: LinkingValidateReqType
  ): Promise<{ body: LinkingValidateResType } & APIResponseType>;

  linkingInitiate(
    req: LinkingInitiateReqType
  ): Promise<{ body: LinkingInitiateResType; header: any } & APIResponseType>;

  getWalletPayload(
    req: GetWalletPayloadReqType,
    wallet: 'GoogleWallet' | 'SamsungWallet'
  ): Promise<{ body: GetWalletPayloadResType } & APIResponseType>;

  getCardProvisioningStatus(): Promise<
    { body: GetCardProvisioningStatusResType } & APIResponseType
  >;

  validateCardProvisioningStatus(
    req: ValidateCardProvisioningStatusReq
  ): Promise<{ body: ValidateCardProvisioningStatusRes } & APIResponseType>;

  executeCardProvisioningConsent(
    req: ExecuteCardProvisioningConsentReq
  ): Promise<{ body: ValidateCardProvisioningStatusRes } & APIResponseType>;
}

export type GetCardsDetailsReqType = {
  cardId: string;
  customerCode?: string;
};

export type GetCardsDetailsResType = {
  accountDetailsList: {
    accountDetails: {
      institutionCode: string;
      accountNumber: string;
      currency: {
        currCode: string;
        alphaCode: string;
      };
      accountTypeCode: string;
      classId: number;
      accountStatus: string;
      vipFlag: number;
      blockedAmount: number;
      unclearCredit: number;
      availableBalance: number;
      availableBalanceToSpend: number;
      creditLimit: number;
      remainingCashLimit: number;
      userData1: string;
      userData2: string;
      userData3: string;
      userData: string;
      userData5: string;
    };
  }[];
  cardDetailsList: {
    cardDetails: {
      responseCardIdentifier: {
        pan: string;
        maskedPan: string;
        vPan: string;
        seqno: number;
      };
      expiryDate: string;
      cardDesign: string;
      renewsOn: string;
      effectiveDate: string;
      cardStatus: string;
      oldPlasticExpiryDate: string;
      oldPlasticCardStatus: string;
      embossingName: string;
      title: string;
      firstName: string;
      lastName: string;
      fullName: string;
      additional: boolean;
      batchNumber: number;
      serviceCode: string;
      kinship: string;
      dateOfBirth: string;
      lastActivity: string;
      lastStatusChangeDate: string;
      activationDate: string;
      dateLastIssued: string;
      PVV: string;
      userData: string;
      userData1: string;
      userData2: string;
      userData3: string;
      userData4: string;
      userData5: string;
      memo: string;
      cardAuthorizationParameters: {
        position: number;
        value: string;
      }[];
      l10NTitle: string;
      l10NFirstName: string;
      l10NLastName: string;
      PinStatus: string;
    };
    cardPinDetailsList: {
      pinTries: number;
      pinType: number;
      dateSet: string;
      dateChanged: string;
    }[];
    cardProduct: {
      institutionCode: string;
      productCode: string;
      description: string;
      bin: string;
      deniedServices: [number];
      localeDescriptionsList: {
        locale: string;
        shortDescription: string;
        description: string;
      }[];
    };
  }[];
};

export type GetCardsListInquiryReqType = {
  consumerId: string;
};

export type GetCardsListInquiryResType = {
  cardDetailsList: {
    cardDetails: {
      responseCardIdentifier: {
        pan: string;
        maskedPan: string;
        vPan: string;
        seqno: number;
      };
      expiryDate: string;
      effectiveDate: string;
      cardStatus: string;
      oldPlasticExpiryDate: string;
      oldPlasticCardStatus: string;
      embossingName: string;
      title: string;
      firstName: string;
      lastName: string;
      additional: boolean;
      batchNumber: number;
      serviceCode: string;
      kinship: string;
      dateOfBirth: string;
      lastActivity: string;
      lastStatusChangeDate: string;
      activationDate: string;
      dateLastIssued: string;
      PVV: string;
      userData: string;
      userData1: string;
      userData2: string;
      userData3: string;
      userData4: string;
      userData5: string;
      cemo: string;
      cardAuthorizationParameters: {
        position: number;
        value: string;
      }[];
      l10NTitle: string;
      l10NFirstName: string;
      l10NLastName: string;
    };
    cardProduct: { productCode: string };
    accountDetailsList: {
      accountDetails: {
        availableBalance: string;
        currency: {
          currCode: string;
          alphaCode: string;
        };
        priority: string;
      };
    };
  }[];
  accountDetailsList: {
    accountDetails: {
      institutionCode: string;
      accountNumber: string;
      currency: {
        currCode: string;
        alphaCode: string;
      };
      accountTypeCode: string;
      classId: string;
      accountStatus: string;
      vipFlag: string;
      blockedAmount: number;
      unclearCredit: number;
      availableBalance: number;
      availableBalanceToSpend: number;
      creditLimit: number;
      remainingCashLimit: number;
      userData1: string;
      userData2: string;
      userData3: string;
      userData4: string;
      userData5: string;
    };
  }[];
};

export type GetCardFeeReqType = {
  cardProductCode: string;
  feeCode?: string;
  vpan?: string;
};

export type GetCardFeeResType = {
  responseCardIdentifier: {
    pan: string;
    maskedPan: string;
    vPan: string;
    seqno: number;
  };
  applicableFeeList: {
    feeProfileCode: string;
    feeProfileDescription: string;
    feeOperation: {
      feeCode: number;
      description: string;
      cyclic: boolean;
    };
    description: string;
    cycleDetails: {
      code: string;
      description: string;
      cycleBase: number;
      cycleMultiplier: number;
      cycleStart: number;
      cycleDay: number;
      cycleMonth: number;
    };
    feeDateField: string;
    feeAmount: number;
    supplementaryFeeAmount: number;
    SupplementaryVatAmount: number;
    additionalConditionList: {
      conditionCode: string;
      conditionValue: string;
    }[];
    feeOverrideList: {
      description: string;
      enabled: boolean;
      priority: number;
      overrideAmount: number;
      overrideSupplementaryAmount: number;
      startDate: string; //date
      endDate: string; //date
      applyToAll: boolean;
      feeOverrideScopeList: {
        overrideScopeType: string;
        overrideValue: string;
      }[];
    }[];
  }[];
};

export type GetCardEmbossingInfoReqType = {
  customerCode?: string;
  vpan?: string;
  sequenceNumber?: number;
  expiryDate?: string;
};
export type GetCardEmbossingInfoResType = {
  track1: string;
  track2: string;
  track3: string;
  emvTrack1: string;
  emvTrack2: string;
  clearPan: string;
  pinBlock: string;
  cvv: string;
  cvv2: string;
  iCvv: string;
  pvv: string;
};

export type CardManageReqType = {
  action: number;
  institutionCode: string;
  vPan: string;
  customerCode: string;
};
export type CardManageResType = {
  customerDetails: {
    customerCode: string;
    idNumber: string;
    typeId: 0;
    preferredLanguage: string;
    externalCustomerCode: string;
    title: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string; //date
    userData1: string;
    userData2: string;
    userData3: string;
    userData4: string;
    customerSegment: string;
  };
  accountDetailsList: {
    institutionCode: string;
    accountNumber: string;
    currency: {
      currCode: string;
      alphaCode: string;
    };
    accountTypeCode: string;
    classId: number;
    accountStatus: string;
    vipFlag: string;
    blockedAmount: number;
    unclearCredit: number;
    availableBalance: number;
    availableBalanceToSpend: number;
    creditLimit: number;
    remainingCashLimit: number;
    userData1: string;
    userData2: string;
    userData3: string;
    userData4: string;
    userData5: string;
  }[];
  cardDetailsList: {
    cardDetails: {
      responseCardIdentifier: {
        maskedPan: string;
        vPan: string;
        seqno: number;
      };
      expiryDate: string; //date
      effectiveDate: string; //date
      cardStatus: string;
      oldPlasticExpiryDate: string; //date
      oldPlasticCardStatus: string;
      embossingName: string;
      title: string;
      firstName: string;
      lastName: string;
      additional: boolean;
      batchNumber: number;
      serviceCode: string;
      kinship: string;
      dateOfBirth: string; //date
      lastActivity: string; //date
      lastStatusChangeDate: string; //date
      activationDate: string; //date
      dateLastIssued: string; //date
      PVV: string;
      userData: string;
      userData1: string;
      userData2: string;
      userData3: string;
      userData4: string;
      userData5: string;
      memo: string;
      cardAuthorizationParameters: {
        position: number;
        value: string;
      }[];
      l10NTitle: string;
      l10NFirstName: string;
      l10NLastName: string;
    };
    cardProduct: {
      institutionCode: string;
      productCode: string;
      description: string;
      bin: string;
      deniedServices: number[];
      localeDescriptionsList: {
        locale: string;
        shortDescription: string;
        description: string;
      }[];
    };
  }[];
};

export type CardCancelReqType = {
  UserId: string;
  CustomerId: string;
  CardType: string;
  VPAN: string;
  CancelationReason: string;
};

export type GetCardDisputeReasonsReq = {
  transactionRequestId: string;
};

export type CardDisputeReasonType = {
  claimType: string;
  reasonCode: string;
  reasonDescription: string;
};

export type CardDisputeReasonChannelType = {
  channel: string;
  disputeReasons: CardDisputeReasonType[];
};

export type GetCardDisputeReasonsResType = {
  cardDisputeReasons: CardDisputeReasonChannelType[];
};

export type CardCancelResType = {};

export type CardClaimManageReqType = {
  OperationMode: string;
  CardIdentifier?: {
    Pan?: string;
    Vpan?: string;
    SequenceNumber?: number;
    ExpiryDate?: string;
  };
  AccountIdentifier?: {
    AccountNumber?: string;
    InstitutionCode: string;
    Currency?: {
      CurrCode?: string;
      AlphaCode?: string;
    };
    UniqueId?: string;
  };
  TlogId?: number;
  ClaimId?: number;
  NewClaimStatus?: number;
  ClaimAmount?: {
    Amount: number;
    Currency: {
      CurrCode: string;
      AlphaCode: string;
    };
  };
  ClaimReason?: string;
  UserMemo?: {
    UserName: string;
    Memo: string;
    ExternalReference: string;
  };
  Channel: string;
  AmountFlag: string;
  ClaimType: string;
  CreditCustomer: boolean;
};
export type CardClaimManageResType = {
  ClaimId: string;
};

export type CardClaimsInquiryReqType = {
  cardId: string;
  customerCode?: string;
  claimId?: number;
  TlogId?: number;
  claimReason: string;
  claimStatus: string;
};
export type CardClaimsInquiryResType = {
  ClaimId: number;
  TlogId: number;
  ClaimStatus: number;
  ResponseCardIdentifier: {
    MaskedPan: string;
    VPan: string;
    Seqno: number;
  };
  TransactionDetails: {
    TlogId: number;
    Stan: number;
    RetreivalReferenceNumber: string;
    ResponseCardIdentifier: {
      MaskedPan: string;
      VPan: string;
      Seqno: number;
    };
    CardAcceptorLocation: string;
    Mcc: number;
    AcquirerCountry: string;
    AcquirerCountryDetails: {
      IsoCode: string;
      Alpha3: string;
      Alpha2: string;
      DefaultCurrency: {
        CurrCode: string;
        AlphaCode: string;
      };
      Description: {
        Language: string;
        Description: string;
      }[];
    };
    TransmissionDate: string;
    TransmissionTime: string;
    DateLocal: string;
    TimeLocal: string;
    TransactionStatus: number;
    TransactionAmount: {
      Amount: number;
      Currency: {
        CurrCode: string;
        AlphaCode: string;
      };
    };
    BillingAmount: {
      Amount: number;
      Currency: {
        CurrCode: string;
        AlphaCode: string;
      };
    };
    ActionCode: number;
    ResponseCode: string;
    SystemDate: string;
    MessageClass: 1;
    TransctionCode: number;
    CardAcceptorId: string;
    CardAcceptorName: string;
    CardAcceptorCity: string;
    ApprovalCode: string;
    AcquirerId: string;
    OriginalTransmissionDate: string;
    OriginalTransmissionTime: string;
    OriginalMessageClass: number;
    RejectionReason: number;
    AccountNumber: string;
    CommissionAmount: {
      Amount: number;
      Currency: {
        CurrCode: string;
        AlphaCode: string;
      };
    };
    Pending: boolean;
    RejectionDebugText: string;
  };
}[];

export type CardIssuanceReqType = {
  userId: string;
  walletNumber: string;
  cardProduct: string;
  cardType: string;
  NewPin?: string;
  embossingName?: string;
  productColor?: string;
  applicationAddress: {
    addressLine1?: string;
    addressLine2?: string;
    addressLine3?: string;
    addressLine4?: string;
    addressLine5?: string;
    directions?: string;
    city?: string | null;
    postalCode?: string;
    province?: string;
    territory?: string;
    state?: string;
    region?: string;
    county?: string;
    country?: string;
    PoBox?: string;
    addressRole?: number;
  };
};
export type CardIssuanceResType = {
  CardDetails: {
    ResponseCardIdentifier: {
      Pan: string;
      MaskedPan: string;
      VPan: string;
      Seqno: number;
    };
    ExpiryDate: string;
    EffectiveDate: string;
    CardStatus: string;
    CardDesign: string | null;
    OldPlasticExpiryDate: string;
    OldPlasticCardStatus: string;
    EmbossingName: string;
    Title: string;
    FirstName: string;
    LastName: string;
    Additional: boolean;
    BatchNumber: number;
    ServiceCode: string;
    Kinship: string;
    DateOfBirth: string;
    LastActivity: string;
    LastStatusChangeDate: string;
    ActivationDate: string;
    DateLastIssued: string;
    PVV: string;
    UserData: string;
    UserData1: string;
    UserData2: string;
    UserData3: string;
    UserData4: string;
    UserData5: string;
    Memo: string;
    CardAuthorizationParameters: [
      {
        Position: number;
        Value: string;
      }
    ];
    L1numberNTitle: string;
    L1numberNFirstName: string;
    L1numberNLastName: string;
  };
};

export type CardIssuanceValidateReqType = {
  cardProduct: '0001' | '0002';
  cardType: string;
  consumerId: string;
  embossingName: string;
  txnRequestType: 'PLATINUM_CARD_ISSUANCE' | 'CLASSIC_CARD_ISSUANCE';
  walletNumber: string;
  productColor?: 'BLUE' | 'PINK' | 'STA';
};

export type CardIssuanceFeeType = {
  type: string;
  category: string;
  mode: string;
  percentage: number;
  feeAmount: {
    value: number;
    currency: string;
  };
  vatAmount: {
    value: number;
    currency: string;
  };
  isVisible: boolean;
};

export type CardIssuanceValidateResType = {
  fees: Array<CardIssuanceFeeType>;
};

export type CardPinManageReqType = {
  vPan: string;
  expiryDate: string;
  oldPin: string;
  newPin: string;
  customerCode: string;
};
export type CardPinManageResType = {};

export type CardAuthParamUpdateReqType = {
  Vpan: string;
  SequenceNumber?: number;
  ExpiryDate?: string;
  AuthParamPosition: 1 | 3;
  AuthParamValue: '0' | '1';
  Description?: string;
};

export type CardAuthParamUpdateResType = {};
export type CreditCardStatusUpdateInquiryReqType = {
  CardIdentifier: {
    Vpan: string;
    SequenceNumber: number;
    ExpiryDate: string;
  };
  NewStatus: string;
  ForceUpdate?: boolean;
  User?: string;
  Description?: string;
  RequestSource?: number;
  UpdateAllCards?: boolean;
};
export type CreditCardStatusUpdateInquiryResType = {};

export type ForexRateReqType = {
  code: string;
  sourceAmount: string;
  sourceCurrency: string;
  destinationCurrency: string;
};

export type ForexRateResType = {
  sourceAmount: string;
  sourceCurrency: string;
  sourceCurrencyCode: string;
  destinationAmount: string;
  destinationCurrency: string;
  destinationCurrencyCode: string;
};

export type ValidateCardLoadReqType = {
  targetCardVPAN: string;
  sourceWalletNumber: string;
  targetAmount: {
    currency: string;
    value: number;
  };
  transactionRequestType: string;
  accountNumber: string;
};
export type ValidateCardLoadResType = {
  feeAmount: {
    currency: string;
    value: number;
  };
  vatAmount: {
    currency: string;
    value: number;
  };
  exchangeRate: number;
  sourceAmount: {
    currency: string;
    value: number;
  };
  AccountNumber: number;
};

export type ExecuteCardLoadReqType = {
  targetCardVPAN: string;
  sourceWalletNumber: string;
  targetAmount: {
    currency: string;
    value: number;
  };
  transactionRequestType: string;
  accountNumber: string;
};
export type ExecuteCardLoadResType = {};

export type ValidateCardUnLoadReqType = {
  sourceCardVPAN: string;
  targetWallet: string;
  sourceAmount: {
    currency: string;
    value: number;
  };
  transactionRequestType: string;
  AccountNumber: string;
};
export type ValidateCardUnLoadResType = {
  targetAmount: {
    currency: string;
    value: number;
  };
  exchangeRate: number;
  feeAmount: {
    currency: string;
    value: number;
  };
  vatAmount: {
    currency: string;
    value: number;
  };
};

export type ExecuteCardUnLoadReqType = {
  sourceCardVPAN: string;
  targetWallet: string;
  sourceAmount: {
    currency: string;
    value: number;
  };
  targetAmount: {
    currency: string;
    value: number;
  };
  transactionRequestType: string;
  accountNumber: string;
};
export type ExecuteCardUnLoadResType = {};

export type CardExchangeCurrencyReqType = {
  type: 'validate' | 'execute';
  vpan: string;
  consumerId: string;
  fromCurrency: string;
  toCurrency: string;
  amount: string;
  description: string;
  ItemSource: string;
  ItemReferenceCode: string;
};
export type CardExchangeCurrencyResType = {};

export type AddCardAccountCurrencyReqType = {
  vpan: string;
  addedCurrency: string;
  walletNumber: string;
  walletCurrency: string;
};
export type AddCardAccountCurrencyResType = {};

export type GetCardAllowedCurrencyReqType = {
  vpan: string;
};
export type GetCardAllowedCurrencyResType = {
  currenciesList: { code: string; feeAmount: number; feeCurrency: number }[];
};

export type RemoveCardAccountCurrencyReqType = {
  vpan: string;
  accountNumber: string;
};
export type RemoveCardAccountCurrencyResType = {};
export type CardPendingAuthReqType = {
  transactionType: string;
  transactionRequestType: string;
  vpan: string;
  walletNumber: string;
  customerCode?: string;
  authorizationSearchLevel?: number;
  dateFrom?: string;
  dateTo?: string;
  minimumTransactionAmount?: string;
  maximumTransactionAmount?: string;
  currency?: string;
  approvalCode?: string;
  limit?: string;
  offset?: string;
};
export type CardPendingAuthResType = {};
export type CardActivationReqType = {
  CardIdentifier: {
    Vpan: string;
    SequenceNumber: number;
    ExpiryDate: string;
  };
  ForceUpdate: boolean;
  User: string;
  Description: string;
  RequestSource: number;
  UpdateAllCards: boolean;
  Cvv2: string;
};

export type CardActivationResType = {};

export type getCardEligibilityReqType = {};
export type getCardEligibilityResType = {
  cards: [
    {
      cardProduct: string;
      cardType: string;
      eligibleCount: number;
    }
  ];
};
export type GetVisaOffersReqType = {
  start_index: number;
  max_offers: number;
  category: number;
  promoting_country: number;
};

export type GetVisaOffersResType = {
  to: string;
  validity: string;
  offerType: string;
  promoCode: string;
  location: { lat: any; long: any };
  backgroundUrl: string;
  logoUrl: string;
  offerTitle: string;
  merchantName: string;
  bodyText: string;
  merchantType: string;
  website: string;
  howToRedeem: string;
  termsAndCondition: string;
  isOnline: boolean;
  isInStore: boolean;
};

export type GetVisaOffersRefReqType = {
  resources: '';
  lang: 'en' | 'ar';
};

export type GetVisaOffersRefsResType = {
  Refs: {
    label_ar: string;
    label_en: string;
    value: string;
    icon: string;
    key: number;
  }[];
  countries: {
    value: number;
    label: string;
  }[];
};

export type getUCardTransactionReqType = {
  cardId: string;
  InstitutionName: string;
  pageSize: number;
  pageNumber: number;
};
export type getUCardTransactionResType = {};
export type PhysicalCardPrintValidateReqType = {
  cardProduct: string;
  feesAmount: {
    currency: string;
    value: number;
  };
  vatAmount: {
    currency: string;
    value: number;
  };
  walletNumber: string;
};
export type PhysicalCardPrintValidateResType = {};
export type PhysicalCardPrintExecuteReqType = {
  cardProduct: string;
  externalTransactionId: string;
  feesAmount: {
    currency: string;
    value: number;
  };
  vatAmount: {
    currency: string;
    value: number;
  };
  vpan: string;
  walletNumber: string;
  applicationAddress: {
    addressLine1: string;
    addressLine2: string;
    addressLine3?: string;
    addressLine4?: string;
    addressLine5?: string;
    directions?: string;
    city: string;
    postalCode: string;
    province?: string;
    territory?: string;
    state?: string;
    region?: string;
    county?: string;
    country?: string;
    PoBox?: string;
    addressRole?: number;
  };
};
export type PhysicalCardPrintExecuteResType = {
  transactionReferenceId: string;
};

export type ValidateCardProvisioningStatusReq = () => {
  consumerId: string;
  last4Digits: string;
  referenceId: string;
  walletNumber: string;
};

export type ValidateCardProvisioningStatusRes = () => {
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'EXPIRED_OTP' | 'REJECTED';
};

export type ExecuteCardProvisioningConsentReq = {
  referenceId: string;
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'EXPIRED_OTP' | 'REJECTED';
  walletNumber: string;
};

export type GetWalletPayloadReqType = {
  CustomerId: string;
  UserId: string;
  VPAN: string;
  clientWalletAccountID: string;
  clientWalletProvider: string;
  clientDeviceID: string;
  scheme?: string;
};

export type GetWalletPayloadResType = {
  EncryptedPaymentInstrumentJWE: string;
  JWEApp2AppEnrolmentData?: string;
};

export type GetCardProvisioningStatusResType = {
  last4Digits: string;
  walletNumber: string;
  referenceId: string;
};

export type GetVCOFSubscriptionsReqType = {
  vPan: string;
};

export type VCOFSubscriptionType = {
  merchantName: string;
  stopped: boolean;
  mCC: string;
};

export type GetVCOFSubscriptionsResType = {
  subscriptions: Array<VCOFSubscriptionType>;
};

export type UpdateVCOFSubscriptionReqType = {
  merchantName: string;
  VPAN: string;
  mCC: string;
};

export type UpdateVCOFSubscriptionResType = {
  stopInstructionId: string;
};

export type AuthorizeNFCReqType = {
  NFCEncryptedData: string;
};

export type AuthorizeNFCResType = {
  CardDetailsList: {
    CardDetails: {
      MaskedPan: string;
      CardStatus: string;
    };
    CardProduct: {
      ProductCode: string;
      Description: string;
    };
  }[];
};

export type LinkingValidateReqType = {
  walletNumber: string;
  cardProduct: string;
};

export type LinkingValidateResType = {};

export type LinkingInitiateReqType = {
  walletNumber: string;
  cardProduct: string;
  NewPin: string;
};

export type LinkingInitiateResType = {};

export type DeliveryStatusHistoryDTO = {
  status?: string;
  statusDate?: string;
};

export type GetDeliveryRequestDetailsBodyDTO = {
  referenceId?: string;
  nlpOrderId?: string;
  trackingId?: string;
  correlationRequestId?: string;
  customerId?: string;
  partyId?: string;
  status?: string;
  deliveryStatus?: DeliveryStatus;
  dcStatus?: string;
  dcTrackingId?: string;
  trackingUrl?: string;
  productFamily?: string;
  productId?: string;
  productName?: string;
  customerIdNumber?: string;
  customerFullName?: string;
  customerMobile?: string;
  country?: string;
  city?: string;
  address?: string;
  deliveryCompany?: string;
  pickupLocationCode?: string;
  driverName?: string;
  driverPhone?: string;
  driverEmail?: string;
  driverId?: string;
  printAWBURL?: string;
  orderDate?: string;
  note?: string;
  deliveryHistoryLog?: DeliveryStatusHistoryDTO[];
};

export type CardShipmentTrackingStatusInquiryPathParams = {
  referenceId: string;
};

export type CardShipmentTrackingStatusInquiryQueryParams = {
  customerId?: string;
  nlpOrderId?: string;
  trackingId?: string;
};
