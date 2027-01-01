/**
 * Bank cascade field keywords - single source of truth for BeneficiaryFormFields.
 * Order: bank, city, branch, district
 */

/**
 * URL/param placeholders that come from context (parent props), not from form fields.
 * These are excluded when extracting "dependencies" that must be filled by other fields.
 */
export const URL_CONTEXT_VARIABLES = [
  'countryCode',
  'currencyCode',
  'deliveryOption',
  'mtoType',
  'COUNTRY',
  'MTO',
  'CURRENCY',
  'country',
  'currency',
  'countryISOCode',
  'districtCode',
  'routingCode',
];

export const PARAM_CONTEXT_VARIABLES = [
  ...URL_CONTEXT_VARIABLES,
  'receiverCountryIsoCode',
  'receiverCurrencyIsoCode',
];

/**
 * Default page size for paginated dropdown options.
 */
export const DEFAULT_PAGE_LIMIT = 20;

/**
 * API params that have default values (pagination, etc.).
 * Excluded from dependency extraction - not form fields.
 */
export const PARAMETERS_WITH_DEFAULTS = {
  maximumRecords: 'maximumRecords',
  offset: 'offset',
  limit: 'limit',
} as const;

export const PARAM_NAME_MAPPING: Record<string, string> = {
  country: 'countryCode',
  countryISOCode: 'countryCode',
  currency: 'currencyCode',
  mto: 'mtoType',
  routingCode: 'IFSCCODE',
};

export const BANK_FIELD_KEYWORDS: Record<string, string> = {
  bankId: 'bankCode',
  districtCode: 'BankCity',
  branchCode: 'bankBranches',
};

// Bank extra fields (rendered via BankExtraFields, not RegularFieldItem/BankFieldItem)
export const BANK_EXTRA_FIELD_NAMES = {
  IFSC: 'IFSCCODE',
  BANK_ROUTING_NUMBER: 'BankRoutingNumber',
};

export const FIELD_DATA_TYPES = {
  SEARCHABLE: 'SEARCH',
} as const;

// Backup when Firebase internationTransferConfig.lookupResponseMapping is missing
export const DEFAULT_LOOKUP_RESPONSE_MAPPING: Record<string, any> = {
  'v1/lookup/cities': {
    count: 'body.count',
    data: 'body.cities',
    code: 'countryIso3Code',
    nameAr: 'cityNameAr',
    nameEn: 'cityNameEn',
  },
  'v1/mto-fields/nationalities': {
    count: 'body.count',
    data: 'body.nationalities',
    code: 'code',
    nameAr: 'nameAr',
    nameEn: 'nameEn',
  },
  'v1/lookup/states': {
    count: 'body.count',
    data: 'body.states',
    code: 'code',
    nameAr: 'nameAr',
    nameEn: 'nameEn',
  },
  'v1/international-transfers/banks': {
    count: 'body?.count',
    data: 'body.banks',
    code: 'bankCode',
    nameAr: 'bankNameEn',
    nameEn: 'bankNameEn',
  },
  'v1/international-transfers/bank-districts': {
    count: 'body.count',
    data: 'body.bankDistricts',
    code: 'districtCode',
    nameAr: 'districtEnglishName',
    nameEn: 'districtEnglishName',
  },
  'v1/international-transfers/bank-branches': {
    count: 'body.count',
    data: 'body.bankBranches',
    code: 'branchCode',
    nameAr: 'branchEnglishName',
    nameEn: 'branchEnglishName',
  },
};
