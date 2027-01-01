/**
 * Beneficiary Required Fields API Types
 *
 * Type definitions for MTO fields API requests and responses.
 */

/**
 * Request type for getting beneficiary fields
 */
export type GetBeneficiaryFieldsRequest = {
  countryIso3Code: string;
  currencyIso3Code: string;
  deliveryOptionCode: string;
};

/**
 * Beneficiary Field structure from API
 *
 * Note: payloadPaths is added during processing (not from API)
 * It determines where the field value should go in the API payload
 */
export type BeneficiaryField = {
  arrayLength?: number;
  arrayName?: string;
  dataType: string;
  defaultValue?: string;
  displayOrder?: number;
  dynamic?: boolean;
  enumerated?: boolean;

  enumeratedValues?: Array<
    | {
      code: string;
      displayOrder: number;
      nameAr: string;
      nameEn: string;
    }
    | {
      label: string;
      value: string;
    }
  >;
  fieldCategory?: string;
  fieldLabel: string;
  fieldMax?: number | string;
  fieldMin?: number | string;
  fieldName: string;
  validationRegEx?: string;
  visibility: string;
  parameters?: {
    required?: string[];
    optional?: string[];
  };
  url?: string;
  // Flag to identify if field is from additionalFields (MTO-specific)
  isAdditionalField?: boolean;
  // Flag to identify if field is from commonFields
  isCommonField?: boolean;
  // Flag to identify if field is from requiredFields
  isRequiredField?: boolean;
  // MTO key for additionalFields (e.g., "WU", "TRANSFAST", "H2H")
  mtoKey?: string;
  exampleFormat?: string;
  // Date fields only: ISO date (YYYY-MM-DD) or relative offset like "-15y".
  maxDate?: string;

  // Each entry: when this field's value is one of `values`, the fields in `fields` become visible.
  dependentFields?: Array<{
    fields: string[];
    values: string[];
  }>;

  //Because this field depends on another field, its name will be determined after retrieving the value from the dependency field.
  creationFieldName?: string;
};

/**
 * Required Fields Response from BeneficiaryRequiredFieldsService
 * Contains both grouped and flat representations
 */
export type IRequiredFieldsResponse = {
  commonFields: BeneficiaryField[];
  additionalFields: { [key: string]: BeneficiaryField[] };
};

/**
 * Response type for beneficiary fields
 */
export type GetBeneficiaryFieldsResponse = {
  [field: string]:
  | BeneficiaryField[]
  | { [key: string]: BeneficiaryField[] }
  | any;
};
/**
 * Response wrapper type for API calls
 */
export type APIResponse<T> = Promise<{
  body: T;
  withError: boolean;
  errorCode?: string;
}>;
