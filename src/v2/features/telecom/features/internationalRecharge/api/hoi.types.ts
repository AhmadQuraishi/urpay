import type {APIResponseType} from 'urpay/utils/types';

//======================== Class Interface ==============================

export interface HoiInterface {
  getHoiCountryList(
    req: GetHoiCountryListReqType,
  ): Promise<{body: GetHoiCountryListResType} & APIResponseType>;

  walletToHoiTransferExecute(
    req: WalletToHoiTransferExecuteReqType,
  ): Promise<{body: WalletToHoiTransferExecuteResType} & APIResponseType>;

  hoiProviders(
    req: HoiProvidersReqType,
  ): Promise<{body: HoiProvidersResType} & APIResponseType>;

  getProviderProducts(
    req: GetProviderProductsReqType,
  ): Promise<{body: GetProviderProductsResType} & APIResponseType>;

  walletToHoiTransferValidate(
    req: WalletToHoiTransferValidateReqType,
  ): Promise<{body: WalletToHoiTransferValidateResType} & APIResponseType>;

  getProductsByNumber(
    req: GetProductsByNumberReqType,
  ): Promise<{body: GetProductsByNumberResType} & APIResponseType>;

  getProductDescription(
    req: GetProductDescriptionReqType,
  ): Promise<{body: GetProductDescriptionResType} & APIResponseType>;

  getTransactionsList(
    req: GetTransactionsListReqType,
  ): Promise<{body: GetTransactionsListResType} & APIResponseType>;

  getcountryList(
    req: GetEsimCountryListReqType,
  ): Promise<{body: GetEsimCountryListResType} & APIResponseType>;

  getEsimRegionsLis(
    req: GetEsimRegionsLisListReqType,
  ): Promise<{body: GetEsimRegionsLisListResType} & APIResponseType>;

  getEsimPackagesList(
    req: GetEsimPackagesListReqType,
  ): Promise<{body: GetEsimPackagesListResType} & APIResponseType>;

  getEsimNetworksList(
    req: GetEsimNetworksListReqType,
  ): Promise<{body: GetEsimNetworksListResType} & APIResponseType>;

  validateEsim(
    req: ValidateEsimReqType,
  ): Promise<{body: ValidateEsimResType} & APIResponseType>;

  executeEsim(
    req: ExecuteEsimReqType,
  ): Promise<{body: ExecuteEsimResType} & APIResponseType>;

  getOrderedeSIM(
    req: GetOrderedeSIMReqType,
  ): Promise<{body: GetOrderedeSIMResType} & APIResponseType>;

  getPackagesConsumption(
    req: GetPackagesConsumptionReqType,
  ): Promise<{body: GetPackagesConsumptionResType} & APIResponseType>;

  getEsimAddOnsPackagesList(
    req: GetEsimAddOnsPackagesListReqType,
  ): Promise<{body: GetEsimPackagesListResType} & APIResponseType>;

  validateEsimAddOns(
    req: ValidateEsimAddOnsReqType,
  ): Promise<{body: ValidateEsimAddOnsResType} & APIResponseType>;

  executeEsimAddOns(
    req: ExecuteEsimAddOnsReqType,
  ): Promise<{body: ExecuteEsimAddOnsResType} & APIResponseType>;

}

//========================================================================
export type GetHoiCountryListReqType = {};

export type GetHoiCountryListResType = {
  HOICountriesListInquiryRs: {
    countryCode: string,
    countryName: string,
  }[],
};

export type WalletToHoiTransferExecuteReqType = {
  walletNumber: string,
  countryCode: string,
  providerName: string,
  productName: string,
  productCode: string,
  productValue: {
    currency: string,
    value: number,
  },
  targetMobileNumber: string,
};

export type WalletToHoiTransferExecuteResType = {
  transactionReferenceNumber: string,
  transactionStatus: string,
  transactionDateTime: string,
};

export type HoiProvidersReqType = {
  countryCode: string,
};

export type HoiProvidersResType = {
  HOICountryProvidersInquiryRs: {
    providerCode: string,
    providerName: string,
    providerLogos: string[],
    countryCode: string,
  }[],
};

export type GetProviderProductsReqType = {
  providerCode: string,
};

export type GetProviderProductsResType = {
  HOIProviderProductsInquiryRs: {
    providerCode: string,
    productCode: string,
    productName: string,
    productDescription: string,
    productType: string,
    productValidity: number,
    productValue: number,
    receiveValue: number,
    receiveCurrency: string,
    benefits: string[],
  }[],
};

export type WalletToHoiTransferValidateReqType = {
  amount: {
    currency: string,
    value: number,
  },
  walletNumber: string,
  countryCode: string,
  providerName: string,
  productName: string,
  productValue: number,
  destinationMobile: string,
};

export type WalletToHoiTransferValidateResType = {
  debitAmount: {
    currency: string,
    value: number,
  },
  fees: {
    category: string,
    feeAmount: {
      currency: string,
      value: number,
    },
    isVisible: string,
    mode: string,
    percentage: number,
    type: string,
    vatAmount: {
      currency: string,
      value: number,
    },
  }[],
};

export type GetProductsByNumberReqType = {
  phoneNumber: string
}

export type GetProductsByNumberResType = {}

export type GetProductDescriptionReqType = {
  productCode: string
}

export type GetProductDescriptionResType = {
  productCode: string,
  productName: string,
  productDescription: string
}

export type GetTransactionsListReqType = {
  walletNumber: string,
  offset: number,
  limit: number
}

export type TransactionItemType = {
  amount: number,
  beneficiaryMobile: string,
  countryCode: string,
  currency: string,
  productCode: string,
  productName: string,
  productValid: boolean,
  providerCode: string,
  providerLogo: string,
  providerName: string,
  tagPage: string,
  transactionDate: string,
  transactionRequestType: string
}

export type GetTransactionsListResType = {
  telecomRechargeTransactions: Array<TransactionItemType>
}

export type GetEsimCountryListReqType = {
  code: string,
  name: string,
  page: string,
  pageSize: string
};

export type  ESimCountryType = {countryCode: string, countryName: string, flag: string}

export type GetEsimCountryListResType = {
  data: {
    items: Array<ESimCountryType>
  },
  page: number,
  pageSize: number,
  totalPages: number,
  totalItems: number
};

export type GetEsimRegionsLisListReqType = {
  code: string,
  name: string,
  page: string,
  pageSize: string
};

export type GetEsimRegionsLisListResType = {
  data: {
    items: Array<{regionCode: string, regionName: string, flag: string}>
  },
  page: number,
  pageSize: number,
  totalPages: number,
  totalItems: number
};

export type GetEsimPackagesListReqType = {
  countryCode: string,
  packageCategory: string,
  regionCode: string,
  pageSize: number,
  page: number,
  sortDescending?: boolean,
  sortBy: 'PackageCategory' | 'PackageName' | 'RegionName' | 'PackagePrice'
};

export type ESimPackageType = {
  packageCategory: string,
  packageCode: string,
  packageName: string,
  packageDescription: string,
  countryCode: Array<string>,
  countryName: Array<string>,
  regionCode: string,
  regionName: string,
  dataUnit: string,
  packagePrice: number,
  validity: number,
  validityUnit: string
}

export type GetEsimPackagesListResType = {
  data: {
    items: Array<ESimPackageType>
  },
  page: number,
  pageSize: number,
  totalPages: number,
  totalItems: number
};

export type GetEsimNetworksListReqType = {
  countryCode: string,
  packageCode: string,
  pageSize: number,
  page: number,
};

export type GetEsimNetworksListResType = {
  data: {
    items: Array<
      {
        countryCode: string,
        operators: Array<string>
      }>
  },
  page: number,
  pageSize: number,
  totalPages: number,
  totalItems: number
};
export type ValidateEsimReqType = {
  amount: {
    currency: string,
    value: number
  },
  walletNumber: string
};

export type ValidateEsimResType = {
  debitAmount: {
    currency: string,
    value: number
  },
  fees: Array<
    {
      category: string,
      feeAmount: {
        currency: string,
        value: number
      },
      isVisible: boolean,
      mode: string,
      percentage: number,
      type: string,
      vatAmount: {
        currency: string,
        value: number
      }
    }
  >
};
export type ExecuteEsimReqType = {

  amount: {
    currency: string,
    value: number
  },
  packageCode: string,
  packageName: string,
  walletNumber: string

};
export type ExecuteEsimResType = {
  transactionReferenceNumber: string,
  transactionStatus: string,
  transactionDateTime: string
};

export type GetOrderedeSIMReqType = {
  orderReference: string,
};
export type GetOrderedeSIMResType = {
  qrCode: string,
  packageCategory: string,
  packageCode: string,
  packageDescription: string,
  packageName: string,
  packagePrice: number,
  countryCode: Array<string>,
  countryName: Array<string>,
  dateCreated: string,
  smdpAddress: string,
  activationCode: string,
  iccid: string,
  matchingId: string,
  orderId: string
};

export type GetPackagesConsumptionReqType = {
  orderReference: string
};

export type GetPackagesConsumptionResType = {
  dataAllocated: boolean,
  dataRemaining: boolean,
  dataUnit: string,
  dataUsed: boolean,
  endDate: string,
  planStatus: string
};
export type GetEsimAddOnsPackagesListReqType = {
  packageCode: string,
  orderId: string,
  page: boolean,
  pageSize: boolean
};

export type ValidateEsimAddOnsReqType = {
  amount: {
    currency: string,
    value: number
  },
  walletNumber: string
};

export type ValidateEsimAddOnsResType = {
  debitAmount: {
    currency: string,
    value: number
  },
  fees: Array<
    {
      category: string,
      feeAmount: {
        currency: string,
        value: number
      },
      isVisible: boolean,
      mode: string,
      percentage: number,
      type: string,
      vatAmount: {
        currency: string,
        value: number
      }
    }
  >
};

export type ExecuteEsimAddOnsReqType = {
  amount: {
    currency: string,
    value: number
  },
  addOnPackageCode: string,
  addOnPackageName: string,
  walletNumber: string,
  eSIMOrderReference: string,
  eSIMOrderId: string
};

export type ExecuteEsimAddOnsResType = {
  transactionReferenceNumber: string,
  transactionStatus: string,
  transactionDateTime: string
};
