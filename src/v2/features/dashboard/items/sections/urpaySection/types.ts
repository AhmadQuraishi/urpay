export type ResponseCardIdentifier = {
  maskedPan: string;
  vPan: string;
  seqno: number;
  MaskedPan: string;
};

export type CardAuthorizationParameter = {
  position: number;
  value: string;
};

export type CardDetails = {
  responseCardIdentifier: ResponseCardIdentifier;
  MaskedPan: string;
  expiryDate: string;
  effectiveDate: string;
  cardStatus: string;
  oldPlasticExpiryDate: string | undefined;
  oldPlasticCardStatus: string | undefined;
  embossingName: string;
  title: string | undefined;
  firstName: string;
  lastName: string;
  fullName: string;
  additional: boolean;
  batchNumber: number;
  serviceCode: string;
  kinship: string | undefined;
  dateOfBirth: string;
  lastActivity: string | undefined;
  lastStatusChangeDate: string;
  activationDate: string;
  dateLastIssued: string | undefined;
  cardDesign: string | undefined;
  PinStatus: string;
  userData: string;
  userData1: string | undefined;
  userData2: string | undefined;
  userData3: string | undefined;
  userData4: string | undefined;
  userData5: string | undefined;
  memo: string | undefined;
  cardAuthorizationParameters: CardAuthorizationParameter[];
  l10NTitle: string | undefined;
  l10NFirstName: string;
  l10NLastName: string;
};

export type CardProduct = {
  productCode: string;
};

export type AccountCurrency = {
  [key: string]: any;
};

export type AccountDetails = {
  currency: AccountCurrency;
  priority: number;
};

export type AccountDetailsWrapper = {
  accountDetails: AccountDetails;
};

export type UrpayCard = {
  cardDetails: CardDetails;
  cardProduct: CardProduct;
  accountDetailsList: AccountDetailsWrapper[];
};

export type Body = {
  cardsListToken: string;
  cardDetailsList: UrpayCard[];
  accountDetailsList: AccountDetailsWrapper[];
};

export type ResponseBody = {
  withError: boolean;
  body: Body;
};
