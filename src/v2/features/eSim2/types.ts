/**
 * E-Sim Types
 * Type definitions for the eSim feature
 */

// ============================================================================
// Entity Types
// ============================================================================

export type ESimPackageType = {
  packageCategory: string;
  packageCode: string;
  packageName: string;
  packageDescription: string;
  countryCode: Array<string>;
  countryName: Array<string>;
  regionCode: string;
  regionName: string;
  dataUnit: string;
  dataLimit?: number;
  packagePrice: number;
  validity: number;
  validityUnit: string;
  totalAmount?: number;
};

export type ESimCountryType = {
  countryCode: string;
  countryName: string;
  flag?: string;
  text?: string;
  icon?: any;
  id?: string;
};

export type ESimRegionType = {
  regionCode: string;
  regionName: string;
  flag: string;
};

export type ESimGlobalPlaceholderType = {
    packageCode: string;
    packageName: string;
    isGlobalPlaceholder: boolean;
};

export type ESimNetworkType = {
  countryCode: string;
  operators: Array<string>;
};

export type ESimOrderType = {
  qrCode: string;
  packageCategory: string;
  packageCode: string;
  packageDescription: string;
  packageName: string;
  packagePrice: number;
  countryCode: Array<string>;
  countryName: Array<string>;
  dateCreated: string;
  smdpAddress: string;
  activationCode: string;
  iccid: string;
  matchingId: string;
  orderId: string;
  transactionReferenceId?: string;
  status?: string;
};

export type ESimConsumptionType = {
  dataAllocated: number;
  dataRemaining: number;
  dataUnit: string;
  dataUsed: number;
  endDate: string;
  planStatus: string;
};

export type AmountType = {
  currency: string;
  value: number;
};

export type FeeType = {
  category: string;
  feeAmount: AmountType;
  isVisible: boolean;
  mode: string;
  percentage: number;
  type: string;
  vatAmount: AmountType;
};

// ============================================================================
// Request Types
// ============================================================================

export type GetESimCountryListReqType = {
  pageSize?: number;
  page?: number;
};

export type GetESimRegionsListReqType = {
  pageSize?: number;
  page?: number;
};

export type GetESimPackagesListReqType = {
  countryCode?: string;
  packageCategory?: string;
  regionCode?: string;
  pageSize: number;
  page: number;
  sortDescending?: boolean;
  sortBy?: 'PackageCategory' | 'PackageName' | 'RegionName' | 'PackagePrice';
};

export type GetESimNetworksListReqType = {
  countryCode?: string;
  packageCode: string;
  pageSize?: number;
  page?: number;
};

export type ValidateESimReqType = {
  amount: AmountType;
  walletNumber: string;
};

export type ExecuteESimReqType = {
  amount: AmountType;
  packageCode: string;
  packageName: string;
  walletNumber: string;
  countryCode?: string;
  packageCategory?: string;
  regionCode?: string;
};

export type GetOrderedESimReqType = {
  orderReference: string;
};

export type GetPackagesConsumptionReqType = {
  orderReference: string;
};

export type GetESimAddOnsPackagesListReqType = {
  packageCode: string;
  orderId: string;
  page: number;
  pageSize: number;
  /* Correction: v1 might have had this. */
};

export type ValidateESimAddOnsReqType = {
  amount: AmountType;
  walletNumber: string;
};

export type ExecuteESimAddOnsReqType = {
  amount: AmountType;
  addOnPackageCode: string;
  addOnPackageName: string;
  walletNumber: string;
  eSIMOrderReference?: string;
  eSIMOrderId: string;
};

// ============================================================================
// Response Types
// ============================================================================

export type PaginatedResponseType<T> = {
  data: {
    items: T[];
  };
  page: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
};

export type ValidateESimResType = {
  debitAmount: AmountType;
  fees: FeeType[];
};

export type ExecuteESimResType = {
  transactionReferenceNumber: string;
  transactionStatus: string;
  transactionDateTime: string;
};

export type GetESimCountryListResType = PaginatedResponseType<ESimCountryType>;
export type GetESimRegionsListResType = PaginatedResponseType<ESimRegionType>;
export type GetESimPackagesListResType = PaginatedResponseType<ESimPackageType>;
export type GetESimNetworksListResType = PaginatedResponseType<ESimNetworkType>;

export type GetOrderedESimResType = ESimOrderType;
export type GetPackagesConsumptionResType = ESimConsumptionType;
export type ValidateESimAddOnsResType = ValidateESimResType;
export type ExecuteESimAddOnsResType = ExecuteESimResType;
export type GetESimAddOnsPackagesListResType = PaginatedResponseType<ESimPackageType>;
