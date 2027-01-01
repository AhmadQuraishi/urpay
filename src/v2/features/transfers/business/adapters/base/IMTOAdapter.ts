/**
 * IMTOAdapter Interface
 *
 * Common interface for all MTO adapters.
 * Adapters handle business logic and coordinate with services for API calls.
 */

import {
  IEstimatePriceParams,
  IPriceEstimateResult,
  IValidateTransferParams,
  IValidationResult,
  IExecuteTransferParams,
  IExecutionResult,
  IAMLResult,
  MTO,
  ITransactionDetails,
  ITransactionResultData,
  IOTPMappingResult,
  IPromoCodeData,
  IBeneficiaryDetails,
} from '../../types';
import {IRewardsEligibilityParams} from '../../services/mto/base/MTOBaseService';
import type {IRequiredFieldsParams} from '../../services/types';
import type {BeneficiaryField, IRequiredFieldsResponse} from '../../../api/BeneficiaryRequiredFields.types';

export interface IConfirmationAmounts {
  transferAmount?: number;
  fees?: number;
  vat?: number;
  totalAmount?: number;
  receiveAmount?: number;
  receiveCurrency?: string;
  exchangeRate?: number | string;
}

/**
 * MTO Adapter Interface
 *
 * All MTO adapters must implement this interface.
 * Adapters contain business logic and delegate API calls to services.
 */
export interface IMTOAdapter {
  /**
   * Identification helpers
   */
  getMTOKeys(): string[];
  recognizeMTOId(mtoId: string | undefined): boolean;
  getMTOEnum(): MTO;
  getNormalizedId(): string;
  extractMTOData(operators: Record<string, unknown>): {
    data: Record<string, unknown>;
    canonicalKey: string;
    rest: Record<string, unknown>;
  } | null;

  /**
   * Estimate price for a transfer
   * Business logic: Transform params, call service, transform response
   *
   * @param params - Price estimation parameters (without mto field)
   * @returns Price estimation result
   */
  estimatePrice(
    params: Omit<IEstimatePriceParams, 'mto'>
  ): Promise<IPriceEstimateResult>;

  /**
   * Validate a transfer
   * Business logic: Apply business rules, coordinate AML, call service
   *
   * @param params - Validation parameters (without mto field)
   * @param amlResult - AML check result
   * @returns Validation result
   */
  validate(
    params: Omit<IValidateTransferParams, 'mto'>,
    amlResult: IAMLResult
  ): Promise<IValidationResult>;

  /**
   * Extract amount values from this MTO's raw validation response for confirmation.
   */
  mapConfirmationAmounts(
    response: Record<string, any>
  ): IConfirmationAmounts;

  /**
   * Execute a transfer
   * Business logic: Transform params, call service, transform response
   *
   * @param params - Execution parameters (without mto field)
   * @returns Execution result
   */
  execute(
    params: Omit<IExecuteTransferParams, 'mto'>
  ): Promise<IExecutionResult>;

  /**
   * Check rewards/cashback eligibility for this MTO
   */
  checkRewardsEligibility(params: IRewardsEligibilityParams): Promise<boolean>;

  /**
   * Check if this MTO is supported for the given beneficiary details
   * Business logic: Apply business rules for support
   *
   * @returns true if MTO is supported, false otherwise
   */
  isSupported(): boolean;

  /**
   * Get transaction type for AML check
   * Business logic: MTO-specific transaction type determination
   *
   * @param beneficiaryDetails - Beneficiary details
   * @returns Transaction type string or undefined
   */
  getTransactionType?(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined;

  /**
   * Build AML params with MTO-specific fields
   * Business logic: MTO-specific AML param building (e.g., firstNameMG/lastNameMG)
   *
   * @param baseParams - Base AML params (transactionType, sendAmount, etc.)
   * @param beneficiaryDetails - Beneficiary details
   * @returns Complete AML params with MTO-specific fields
   */
  buildAMLParams?(baseParams: {
    transactionType: string;
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
  }): Record<string, unknown>;

  /**
   * Execute AML check
   * Business logic: Orchestrates AML check (gets transaction type, builds params, calls service)
   *
   * @param params - AML check parameters
   * @returns AML check result
   */
  executeAMLCheck?(params: {
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
    amlExtraData?: Record<string, unknown>;
  }): Promise<IAMLResult>;

  /**
   * Resolve agent/recipient name from beneficiary details
   * Business logic: Check cached data first, then fetch from API if needed
   * Optional: Implement if MTO needs to resolve agent/recipient names
   *
   * @param beneficiaryDetails - Beneficiary details
   * @param agentId - Agent/recipient ID (MTO-specific)
   * @returns Agent/recipient name or undefined
   */
  resolveAgentName?(
    beneficiaryDetails: IBeneficiaryDetails,
    agentId?: string
  ): Promise<string | undefined>;

  /**
   * Map validation result to OTP_Details
   * Business logic: MTO-specific OTP details mapping
   * Extracts only business data from validation result (no UI context)
   *
   * @param validationResult - Validation result
   * @returns OTP mapping result with OTP_Details, validateResponse, executeData, etc.
   */
  mapOTPDetails?(validationResult: IValidationResult): IOTPMappingResult;

  /**
   * Build transaction details for success screen
   * Business logic: MTO-specific transaction details building
   *
   * @param params - Transaction details parameters
   * @returns Transaction details object
   */
  buildTransactionDetails?(params: {
    beneficiaryDetails: IBeneficiaryDetails;
    resultData: ITransactionResultData | Record<string, unknown>;
    receiverName: string;
    walletName?: string;
    t: (key: string) => string;
  }): ITransactionDetails;

  /**
   * Check if this MTO supports promo codes
   * Business logic: MTO-specific promo code support
   *
   * @returns true if MTO supports promo codes, false otherwise
   */
  supportsPromoCode(): boolean;

  /**
   * Extract promo code data from validation result
   * Business logic: MTO-specific promo code data extraction
   *
   * @param validationResult - Validation result from validate method
   * @param promoCode - Optional promo code
   * @param isReferralCode - Whether it's a referral code
   * @returns Promo code data with discount, validity, and extracted data
   */
  extractPromoCodeData(
    validationResult: IValidationResult,
    promoCode?: string,
    isReferralCode?: boolean
  ): IPromoCodeData;

  /**
   * Get purpose-of-transfer options for this MTO
   * Returns purpose options available for this MTO (may be filtered by country/currency/deliveryOption)
   *
   * @param country - Receiver country code (e.g., 'YEM')
   * @param currency - Receiver currency ISO code (e.g., 'USD')
   * @param deliveryOption - Selected delivery option
   * @returns Array of purpose options with values and localization keys
   */
  getPurposeOfTransferOptions(
    country?: string,
    currency?: string,
    deliveryOption?: string
  ): Promise<Array<{value: string; labelKey: string}>>;

  /**
   * Get required fields for beneficiary creation/editing
   * Orchestrates Firestore + API field resolution for the given route.
   * For create/edit flow (no mtoId in params), resolves the default MTO internally.
   * For transfer flow, uses the mtoId passed in params.
   *
   * @param params - Route parameters (countryCode, currencyCode, deliveryOption, optional mtoId)
   * @returns Required fields organized by category (commonFields + additionalFields)
   */
  getRequiredFields(params: IRequiredFieldsParams): Promise<IRequiredFieldsResponse>;

  /**
   * Get missing fields for a beneficiary
   * Fetches all required fields via getRequiredFields and filters out fields
   * that already have values in the beneficiary details.
   *
   * @param params - Route parameters (countryCode, currencyCode, deliveryOption, optional mtoId)
   * @param beneficiaryDetails - Current beneficiary data to check against
   * @returns Filtered { commonFields, additionalFields } with only missing fields
   */
  getMissingFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails
  ): Promise<IRequiredFieldsResponse>;

  /**
   * Check if beneficiary has all required fields for the given route.
   * Delegates to getMissingFields.
   *
   * @param params - Route parameters including optional mtoId
   * @param beneficiaryDetails - Current beneficiary data to validate
   * @returns Validation result with missing fields grouped by category
   */
  hasRequiredFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails
  ): Promise<{
    hasMissingFields: boolean;
    commonFields: BeneficiaryField[];
    additionalFields: Record<string, BeneficiaryField[]>;
  }>;

  /**   * UI metadata helpers (optional)
   */
  getBankName?(beneficiaryDetails: IBeneficiaryDetails): string | undefined;

  getAccountNumber?(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined;

  getIconPath?(): string;

  getMTOName?(): string;

  getTermsUrl?(): string;

  /**
   * Get beneficiary MTO info fields for the details form.
   * Calls getRequiredFields, fills values from beneficiary details,
   * and returns grouped fields with initial values and disabled field names.
   *
   * @param params - Route parameters (countryCode, currencyCode, deliveryOption)
   * @param beneficiaryDetails - Beneficiary details to extract values from
   * @returns Grouped fields, initial values, and disabled field names for the form
   */
  getBeneficiaryMtoInfoFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails,
  ): Promise<{
    groupedFields: IRequiredFieldsResponse;
    initialValues: Record<string, any>;
    disabledFieldNames: string[];
  }>;

  mapBeneficiaryCreationConfirmationFields(beneficiaryDetails: IBeneficiaryDetails):IBeneficiaryDetails;
  mapBeneficiaryCreationValidationFields(beneficiaryDetails: IBeneficiaryDetails):IBeneficiaryDetails;
  mapBeneficiaryCreationExecutionFields(beneficiaryDetails: IBeneficiaryDetails):IBeneficiaryDetails;
  mapBeneficiaryReplaceExecutionFields(originBeneficiaryDetails: IBeneficiaryDetails, updatedBeneficiaryDetails: IBeneficiaryDetails):IBeneficiaryDetails;
}
