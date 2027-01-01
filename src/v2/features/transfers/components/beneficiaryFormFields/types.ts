/**
 * BeneficiaryFormFields types
 * Central place for all interfaces and types used across the BeneficiaryFormFields component.
 */

import type {MutableRefObject} from 'react';
import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';

export type {BeneficiaryField};

/** Props for useController hook. Fields can be array, grouped object, or null/undefined. */
export interface UseControllerProps {
  fields:
    | Record<string, BeneficiaryField[]>
    | BeneficiaryField[]
    | null
    | undefined;
  countryCode?: string;
  currencyCode?: string;
  deliveryOption?: string;
}

/** Options for clearDownstreamBankFieldsOnChange. Name-based cascade; no bankFields array. */
export interface ClearDownstreamBankFieldsOptions {
  currentBankFieldValues: Record<string, any>;
  previousBankFieldValuesRef: MutableRefObject<Record<string, any>>;
  setFieldValue: (
    field: string,
    value: string,
    shouldValidate?: boolean
  ) => void;
  setTouched: (
    field: string,
    touched?: boolean,
    shouldValidate?: boolean
  ) => void;
  setError: (field: string, message: string | undefined) => void;
  /** Called with field names that were cleared, so parent can remount only those (e.g. to reset dropdown state). */
  onCleared?: (fieldNames: string[]) => void;
}

/** Props for BeneficiaryFormFields component. */
export interface BeneficiaryFormFieldsProps {
  fields:
    | Record<string, BeneficiaryField[]>
    | BeneficiaryField[]
    | null
    | undefined;
  loading?: boolean;
  countryCode?: string;
  currencyCode?: string;
  deliveryOption?: string;
  disabledFieldNames?: string[];
}

/** Props for RegularFieldItem (text input, enumerated dropdown, URL-based dropdown). */
export interface RegularFieldItemProps {
  field: BeneficiaryField;
  loading?: boolean;
  countryCode?: string;
  currencyCode?: string;
  deliveryOption?: string;
  disabled?: boolean;
}

/** Props for MobileCountryCodeFieldItem (combined country code dropdown + wallet number input). */
export interface MobileCountryCodeFieldItemProps {
  countryCodeField: BeneficiaryField;
  walletNumberField: BeneficiaryField;
  loading?: boolean;
  countryCode?: string;
  currencyCode?: string;
  deliveryOption?: string;
  disabled?: boolean;
}

/** Props for BankFieldItem (cascade dropdown: bank, city, branch, district). */
export interface BankFieldItemProps {
  field: BeneficiaryField;
  fieldIndex: number;
  allFields: BeneficiaryField[];
  countryCode?: string;
  currencyCode?: string;
  deliveryOption?: string;
  disabled?: boolean;
  /** false = cascade path; set false when user picks a bank dropdown */
  setIsIFSCActive: (active: boolean) => void;
  /** Skeleton on bank dropdowns while IFSC lookup runs */
  isIfscBankLookupLoading: boolean;
}

/** Dropdown option shape (label/value). Used by enumerated and URL-fetched options. */
export interface DropdownOption {
  label: string;
  value: string;
}

/** Params for checkFieldDependencies. Used to validate field dependencies before enabling dropdown. */
export interface CheckDependenciesParams {
  field: BeneficiaryField;
  formValues: Record<string, any>;
  context: Record<string, any>;
}

/** Props for useDynamicFieldOptions hook. Fetches options from URL when field has dynamic options. */
export interface UseDynamicFieldOptionsProps {
  field: BeneficiaryField;
  formValues: Record<string, any>;
  countryCode?: string;
  currencyCode?: string;
  deliveryOption?: string;
  mtoType?: string;
  /** When true, skip mount fetch and use fetchData for paginated loading */
  usePagination?: boolean;
}
