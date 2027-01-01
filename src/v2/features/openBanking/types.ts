export type consentDataResType = {
  header: {};
  body: {consentData: {}; customerData: {}};
};

export type getConsentDataReqType = {
  consentIdentity: string;
};

export type updateConsentReqType = {
  consentIdentity: string;
  data: {walletNumber: string; consentAuthorizationAction: string};
};

export type updateConsentResType = {
  confirmationCode: string;
  TPPRedirectionURI: string;
};

export type DashBoardReqType = {
  limit?: string | number;
  offset?: string | number;
  status?: string;
  fromCreationDate?: string | Date;
  toCreationDate?: string | Date;
  TPPId?: string;
};

export type DashBoardResType = {
  header: {};
  body: {TPPList: []; Pagination: {}};
};

export type SharedTermsDataReqType = {
  consentId: string;
};

export type RevokeConsentReqType = {
  consentId: string;
  xConsentToken?: string;
};

export type SharedTermsDataResType = {
  header: {};
  body: {
    TPPInfo: {};
    ASPSPInfo: {};
    dataGroupsList: [];
    AuthorizedAccountsList: [];
  };
};

export type ConsentDataGroup = {
  title: string;
  moreDetails: {id: string; name: string}[];
};

export type ConsentDetails = {
  xConsentToken?: string;
  consentId?: string;
  ttpName?: string;
  logo?: string;
  imageUrl?: string;
  startingDate?: string;
  endDate?: string;
  currentAccount?: string;
  expiryDate?: string;
  status?: string;
  lastUpdate?: string;
  // Raw StatusUpdateDateTime from the API, used for relative-time checks.
  statusUpdateDate?: string;
  revokedBy?: string;
  sponsorTppName?: string;
  fourthPartyName?: string;
  mainExpandTitle?: ConsentDataGroup[];
  purpose?: string[];
};

export type ConsentListItem = {
  consentId: string;
  status: string;
  ttpName: string;
  creationDate: string;
  logo: string;
  endDate: string;
  lastUpdate: string;
  // Raw StatusUpdateDateTime from the API, used for relative-time checks.
  statusUpdateDate?: string;
  revokeDate?: string;
};

export type ConsentsFilters = {
  status: string[];
  fromDate?: string;
  toDate?: string;
  provider?: string;
};
