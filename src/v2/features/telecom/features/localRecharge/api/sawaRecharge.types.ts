// @flow

export type ErrorResponseT = {
  withError: boolean,
  errorCode?: string,
};

export type APIResponseT<ResponseT> = Promise<
  {body: ResponseT, withError: boolean} | ErrorResponseT,
>;

export interface SawaRechargeInterface {
  getSawaRechargeFee(STCValidateReqType): APIResponseT<SawaValidateResType>;

  executeSawaRechargeFee(STCValidateResType): APIResponseT<SawaExecuteResType>;

  getRecentRechargedNumbers(
    RecentRechargedNumbersReqType
  ): APIResponseT<RecentRechargedNumbersResType>;

  getTelecomCatalogsList(
    TelecomCatalogsReqType
  ): APIResponseT<TelecomCatalogsResType>;

  getTelecomProductsList(
    TelecomProductsListReqType
  ): APIResponseT<TelecomProductsListResType>;

  getProviders(ProviderstReqType): APIResponseT<ProviderstResType>;

  validateZainRechargeFee(
    SawaValidateReqType
  ): APIResponseT<SawaValidateResType>;

  executeZainRechargeFee(SawaExecuteReqType): APIResponseT<SawaExecuteResType>;

  validateMobilyRechargeFee(
    SawaValidateReqType
  ): APIResponseT<SawaValidateResType>;

  executeMobilyRechargeFee(
    SawaExecuteReqType
  ): APIResponseT<SawaExecuteResType>;

  getReorderTransactions(
    ReorderTransactionsReqType
  ): APIResponseT<ReorderTransactionsResType>;

  getReorderDetails(ReorderDetailsReqType): APIResponseT<ReorderDetailsResType>;
}

export type STCValidateReqType = {
  xRequestId: string,
  walletNumber: string,
  mobileNumber: string,
  productCode: string,
  productId: string,
};

export type SawaValidateResType = {
  Fees: {
    currency: string,
    value: number,
  },
  VAT: {
    currency: string,
    value: number,
  },
  TotalTransactionAmount: {
    currency: string,
    value: number,
  },
};

export type STCValidateResType = {
  xRequestId: string,
  walletNumber: string,
  mobileNumber: string,
  productCode: string,
  productId: string,
};

export type SawaExecuteResType = {
  transactionReferenceNumber: string,
  transactionStatus: string,
  transactionDateTime: string,
};

export type RecentRechargedNumbersReqType = {
  walletNumber: string,
  kRechargedNumber: number,
  transactionRequestType: string,
};

export type RecentRechargedNumbersResType = {
  recentRechargedMobileNumbers: string[],
  recentRechargedServiceAccounts: string[],
};

export type TelecomCatalogsReqType = {
  limit: number,
  offset: number,
  providerCode: string,
};

export type SawaCatalogType = {
  code: string,
  id: string,
  providerId: string,
  imageUrl: string,
  isActive: boolean,
  catalogNameAr: string,
  catalogNameEn: string,
  type: string,
};

export type TelecomCatalogsResType = {
  catalogs: Array<SawaCatalogType>,
};

export type TelecomProductsListReqType = {
  catalogId: string,
  limit: number,
  offset: number,
};

export type SawaProductType = {
  id: string,
  type: string,
  productNameEn: string,
  productNameAr: string,
  barcode: string,
  priceWithoutVat: number,
  priceWithVat: number,
  providerId: string,
  providerNameEn: string,
  catalogId: string,
  catalogNameEn: string,
  catalogNameAr: string,
  productCode: string,
  transactionRequestType: string,
  isActive: boolean,
  validityEn?: string,
  validityAr?: string,
  code?: string,
  descriptionAr: string,
  descriptionEn: string,
  callsWithinNetworkEn?: string,
  callsWithinNetworkAr?: string,
  outOfNetworkEn?: string,
  outOfNetworkAr?: string,
  mobileDataEn?: string,
  mobileDataAr?: string,
  socialEn?: string,
  socialAr?: string,
  wifiEn?: string,
  wifiAr?: string,

  //Custom Params
  productId?: string,
  productType?: string,
  productName?: string,
  productValidity?: string,
};

export type TelecomProductsListResType = {
  products: Array<SawaProductType>,
};

export type ProviderstReqType = {};

export type SawaProviderType = {
  companyLogoUrl: string,
  companyType: string,
  id: number,
  isActive: boolean,
  providerNameAr: string,
  providerNameEn: string,
};

export type ProviderstResType = {
  providers: Array<SawaProviderType>,
};

export type SawaExecuteReqType = {
  xRequestId: string,
  walletNumber: string,
  serviceNumber: string,
  productId: string,
};

export type SawaValidateReqType = {
  xRequestId: string,
  walletNumber: string,
  serviceNumber: string,
  productId: string,
};

export type ReorderTransactionsReqType = {
  limit: number,
  offset: number,
  walletNumber: number,
};

export type ReorderTransactionType = {
  MCC: string,
  amount: {
    currency: string,
    value: number,
  },
  billNumber: string,
  billerId: string,
  billerName: string,
  billingAccount: string,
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
  counterpartBeneficiaryName: string,
  counterpartIBAN: string,
  counterpartMobileNumber: string,
  targetBenificiaryMobileNumber: string,
  counterpartPartyImage: string,
  counterpartPartyNameAr: string,
  counterpartPartyNameEn: string,
  externalTransactionId: string,
  feeAmount: {
    currency: string,
    value: number,
  },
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
  transactionDateAndTime: string,
  transactionReferenceId: string,
  transactionRequestType: string,
  transactionType: string,
  vatAmount: {
    currency: string,
    value: number,
  },
  vpan: string,
  tagPage: string,
};

export type ReorderTransactionsResType = {
  transactions: ReorderTransactionType,
  transactionsCount: number,
};

export type ReorderDetailsReqType = {
  priceWithVat: number,
  productCode: string,
  transactionRequestType: string,
};

export type ReorderDetailsResType = {
  catalog: {
    catalogNameAr: string,
    catalogNameEn: string,
    id: string,
    imageUrl: string,
    isActive: boolean,
    providerId: string,
    providerNameAr: string,
    providerNameEn: string,
    type: string,
  },
  product: {
    barcode: string,
    callsWithinNetworkAr: string,
    callsWithinNetworkEn: string,
    catalogId: string,
    catalogNameAr: string,
    catalogNameEn: string,
    iconUrl: string,
    id: string,
    isActive: boolean,
    mobileDataAr: string,
    mobileDataEn: string,
    outOfNetworkAr: string,
    outOfNetworkEn: string,
    pictureUrl: string,
    priceWithVat: number,
    priceWithoutVat: number,
    productCode: string,
    productNameAr: string,
    productNameEn: string,
    providerId: string,
    providerNameAr: string,
    providerNameEn: string,
    socialAr: string,
    socialEn: string,
    transactionRequestType: string,
    type: string,
    validityAr: string,
    validityEn: string,
    wifiAr: string,
    wifiEn: string,
  },
  provider: {
    companyLogoUrl: string,
    companyType: string,
    id: string,
    isActive: boolean,
    providerNameAr: string,
    providerNameEn: string,
  },
};
