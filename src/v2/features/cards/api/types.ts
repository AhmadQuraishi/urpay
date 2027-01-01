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

// Alias for backward compatibility (Samsung Pay specific)
export type GetSamsungPayVisaPayloadResType = GetWalletPayloadResType;

export type CardIssuanceReqType = {
  userId: string;
  walletNumber: string;
  cardProduct: string;
  cardType: string;
  NewPin: string;
  embossingName?: string;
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
      },
    ];
    L1numberNTitle: string;
    L1numberNFirstName: string;
    L1numberNLastName: string;
  };
};

export type CardIssuanceValidateReqType = {
  cardProduct: string;
  cardType: string;
  consumerId: string;
  embossingName?: string | null;
  txnRequestType?: 'PLATINUM_CARD_ISSUANCE' | 'CLASSIC_CARD_ISSUANCE' | string;
  walletNumber: string;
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

