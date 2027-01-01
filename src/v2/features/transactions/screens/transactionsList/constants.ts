import {FilterOption} from '../../components/molecules/searchFilterBar/type';

/**
 * Available filter types for TransactionsList
 */
export type FilterType =
  | 'DATE'
  | 'AMOUNT'
  | 'CARD'
  | 'BENEFICIARY_LOCAL'
  | 'BENEFICIARY_INTERNATIONAL'
  | 'BENEFICIARY_GLOBAL_WALLET'
  | 'TRANSACTION_TYPE';

/**
 * Beneficiary type options for the beneficiary filter
 */
export const BENEFICIARY_TYPE_OPTIONS = {
  LOCAL_BANK: {
    value: 'LOCAL_BANK',
    labelKey: 'LocalBank.Tab',
    apiParams: {
      type: 'LOCAL',
      status: 'ACTIVE',
    },
  },
  INTERNATIONAL_BANK: {
    value: 'INTERNATIONAL_BANK',
    labelKey: 'International.Tab',
    apiParams: {
      type: 'INTERNATIONAL',
      status: 'ACTIVE',
    },
  },
  GLOBAL_WALLET: {
    value: 'GLOBAL_WALLET',
    labelKey: 'WalletInternational.Tab',
    apiParams: {
      type: 'INTERNATIONAL',
      status: 'ACTIVE',
      isGlobalWallet: true,
      deliveryOptionList: 'DIRECT_TO_ACCT',
    },
  },
} as const;

export type BeneficiaryTypeKey = keyof typeof BENEFICIARY_TYPE_OPTIONS;

/**
 * Default filters available in TransactionsList
 * Used when filters.available is not explicitly provided
 */
export const DEFAULT_FILTERS: FilterType[] = ['TRANSACTION_TYPE', 'DATE', 'AMOUNT', 'CARD'];

/**
 * Mapping of filter types to their UI configuration
 */
export const FILTER_TYPE_MAP: Record<string, FilterOption> = {
  TRANSACTION_TYPE: {labelKey: 'TransactionType.Tab', type: 'transactionType'},
  DATE: {labelKey: 'Date.Tab', type: 'date'},
  AMOUNT: {labelKey: 'Amount.Tab', type: 'amount'},
  CARD: {labelKey: 'CardType.Tab', type: 'cardType'},
  BENEFICIARY_LOCAL: {labelKey: 'LocalBank.Tab', type: 'beneficiaryLocal'},
  BENEFICIARY_INTERNATIONAL: {labelKey: 'International.Tab', type: 'beneficiaryInternational'},
  BENEFICIARY_GLOBAL_WALLET: {labelKey: 'WalletInternational.Tab', type: 'beneficiaryGlobalWallet'},
};

/**
 * Default pagination limit for transaction list
 */
export const DEFAULT_TRANSACTION_LIMIT = 20;
