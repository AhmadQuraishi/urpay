/**
 * MTO Base Adapter
 *
 * Base class for all MTO adapters.
 * Adapters handle business logic and coordinate with services for API calls.
 */

import {
  IAMLResult,
  IValidationResult,
  IEstimatePriceParams,
  IPriceEstimateResult,
  IValidateTransferParams,
  IExecuteTransferParams,
  MTO,
  IExecutionResult,
  IPromoCodeData,
  IBeneficiaryDetails,
  ITransactionResultData,
} from '../../types';
import { IMTOService } from '../../services/mto/base/IMTOService';
import {
  IRewardsEligibilityParams,
  IAMLCheckParams,
} from '../../services/mto/base/MTOBaseService';
import {
  DeliveryOption,
  getDeliveryOptionConstant,
  TransferOption,
  getTransferOptionConstant,
} from '../../constants';
import type {IMTOAdapter, IConfirmationAmounts} from './IMTOAdapter';
import type { IRequiredFieldsParams } from '../../services/types';
import type { BeneficiaryField, IRequiredFieldsResponse } from '../../../api/BeneficiaryRequiredFields.types';
import { getBeneficiaryFieldsFromFirestore } from '../../firestore';
import { mergeFieldsBySpecificity } from '../../../utils/fieldUtils';
import { getFieldValueFromBeneficiary } from '../../utils/getFieldValueFromBeneficiary';
import { MoneyGramService } from '../../services/mto/MoneyGramService';
import { isReferralCode } from '../../utils/isReferralCode';
import api from 'urpay/api';
/**
 * MTO Base Adapter
 *
 * Provides common business logic patterns.
 * All MTO adapters should extend this class.
 */
export abstract class MTOBaseAdapter implements IMTOAdapter {
  protected readonly service: IMTOService;

  constructor(service: IMTOService) {
    this.service = service;
  }

  abstract mapConfirmationAmounts(
    response: Record<string, any>
  ): IConfirmationAmounts;

  /**
   * Check if beneficiary has required MTO configuration
   */
  protected isMTOConfigured(
    beneficiaryDetails: IBeneficiaryDetails,
    mtoConstant: string
  ): boolean {
    return (
      beneficiaryDetails?.moneyTransferOperators?.includes(mtoConstant) === true
    );
  }

  /**
   * Check if country code matches
   */
  protected isCountryCode(
    beneficiaryDetails: IBeneficiaryDetails,
    countryCode: string
  ): boolean {
    return beneficiaryDetails?.countryCode === countryCode;
  }

  /**
   * Check rewards/cashback eligibility via service (default: false)
   */
  async checkRewardsEligibility(
    params: IRewardsEligibilityParams
  ): Promise<boolean> {
    if (this.service?.checkRewardsEligibility) {
      return this.service.checkRewardsEligibility(params);
    }
    return false;
  }

  /**
   * Check if this MTO supports promo codes
   * Default: false (override in adapters that support promo codes)
   */
  supportsPromoCode(): boolean {
    return false;
  }

  /**
   * Check if AML result has error
   * Shared validation pattern used by all adapters
   */
  protected checkAMLResult(amlResult: IAMLResult): IValidationResult | null {
    if (amlResult.withError) {
      return {
        withError: true,
        success: false,
        error: amlResult.errorCode || 'AML check failed',
        errorCode: amlResult.errorCode,
      };
    }
    return null;
  }

  /**
   * Set AML security token in API headers
   * Shared pattern used by all adapters
   */
  protected setAMLToken(amlResult: IAMLResult): void {
    if (amlResult.amlSecurityToken) {
      if (api) {
        api.setHeaderData({ xAmlSecurityToken: amlResult.amlSecurityToken });
      }
    }
  }

  /**
   * Determine if code is a referral code (remote-config `referralCodeValidation`)
   * Shared business logic used by all adapters
   */
  protected isReferralCode(code?: string): boolean {
    return isReferralCode(code);
  }

  /**
   * Referral codes are sent as `referralCode`, all other codes as `promoCode`.
   */
  protected buildCodePayload(code?: string): {
    promoCode?: string;
    referralCode?: string;
  } {
    if (!code?.length) {
      return {};
    }
    return this.isReferralCode(code)
      ? {referralCode: code}
      : {promoCode: code};
  }

  /**
   * Set validation token in API headers
   * Shared pattern used by all adapters
   */
  protected setValidationToken(token?: string): void {
    if (token) {
      if (api) {
        api.setHeaderData({
          moneygramSignature: token,
          payloadSignature: token,
          xAmlSecurityToken: undefined,
        });
      }
    }
  }

  /**
   * Map backend-calculated vCash summary values from an execute response.
   * Values are used as-is; the UI must not derive them.
   */
  protected mapVCashResult(apiResponse: {
    TotalAmount?: ITransactionResultData['TotalAmount'];
    vCashAmount?: number;
    netAmount?: ITransactionResultData['netAmount'];
  }): Pick<ITransactionResultData, 'TotalAmount' | 'vCashAmount' | 'netAmount'> {
    return {
      ...(apiResponse?.TotalAmount !== undefined
        ? { TotalAmount: apiResponse.TotalAmount }
        : {}),
      ...(apiResponse?.vCashAmount !== undefined
        ? { vCashAmount: apiResponse.vCashAmount }
        : {}),
      ...(apiResponse?.netAmount !== undefined
        ? { netAmount: apiResponse.netAmount }
        : {}),
    };
  }

  /**
   * Handle service error response
   * Shared pattern for handling service errors
   */
  protected handleServiceError(
    apiResponse: { withError?: boolean; errorCode?: string },
    defaultError: string
  ): IValidationResult {
    return {
      withError: true,
      success: false,
      error: apiResponse.errorCode || defaultError,
      errorCode: apiResponse.errorCode,
    };
  }

  /**
   * Execute AML check (shared implementation for adapters that support it)
   * This is a template method that delegates to adapter-specific methods
   */
  protected async executeAMLCheckTemplate(params: {
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
    amlExtraData?: Record<string, unknown>;
    getTransactionType: (
      beneficiaryDetails: IBeneficiaryDetails
    ) => string | undefined;
    buildAMLParams: (baseParams: {
      transactionType: string;
      sendAmount: number;
      walletNumber: string;
      beneficiaryDetails: IBeneficiaryDetails;
      purposeOfTransfer?: string;
      amlExtraData?: Record<string, unknown>;
    }) => IAMLCheckParams;
  }): Promise<IAMLResult> {
    // Get transaction type
    const transactionType = params.getTransactionType(
      params.beneficiaryDetails
    );
    if (!transactionType) {
      return {
        withError: true,
        errorCode: 'INVALID_TRANSACTION_TYPE',
      };
    }

    // Build AML params
    const amlParams = params.buildAMLParams({
      transactionType,
      sendAmount: params.sendAmount,
      walletNumber: params.walletNumber,
      beneficiaryDetails: params.beneficiaryDetails,
      purposeOfTransfer: params.purposeOfTransfer,
    });

    // Call service (API layer)
    if (this.service?.executeAMLCheck) {
      return this.service.executeAMLCheck({...amlParams,amlExtraData:params.amlExtraData});
    }

    throw new Error('AML check not supported');
  }

  // ============================================
  // HELPER METHODS FOR FIELD EXTRACTION
  // ============================================

  /**
   * Safely extract string field from beneficiary details
   * Common pattern: String(params.beneficiaryDetails?.field || '')
   */
  protected getStringField(
    beneficiaryDetails: IBeneficiaryDetails | undefined,
    fieldName: keyof IBeneficiaryDetails,
    defaultValue: string = ''
  ): string {
    const value = beneficiaryDetails?.[fieldName];
    return String(value || defaultValue);
  }

  /**
   * Safely extract and parse numeric field from beneficiary details
   * Common pattern: parseFloat(String(value || defaultValue))
   */
  protected parseAmount(
    value: number | string | undefined,
    defaultValue: number = 0
  ): number {
    return parseFloat(String(value || defaultValue));
  }

  /**
   * Extract common beneficiary fields for API params
   * Returns an object with commonly used fields
   */
  protected extractCommonBeneficiaryFields(
    beneficiaryDetails: IBeneficiaryDetails | undefined
  ): {
    countryCode: string;
    receiverCurrency: string;
    deliveryOption: string;
    beneficiaryId: string;
  } {
    return {
      countryCode: this.getStringField(beneficiaryDetails, 'countryCode'),
      receiverCurrency: this.getStringField(
        beneficiaryDetails,
        'receiverCurrency'
      ),
      deliveryOption: this.getStringField(beneficiaryDetails, 'deliveryOption'),
      beneficiaryId: this.getStringField(beneficiaryDetails, 'beneficiaryId'),
    };
  }

  // ============================================
  // Constants for required fields
  // ============================================
  private static readonly DEFAULT_DISPLAY_ORDER = 999;
  private static readonly LOG_PREFIX = '[MTOBaseAdapter]';
  private static readonly EMPTY_FIELD_RESPONSE: IRequiredFieldsResponse = {
    commonFields: [],
    additionalFields: {},
  };
  private static moneyGramService: IMTOService | null = null;

  abstract getMTOKeys(): string[];
  abstract getMTOEnum(): MTO;
  abstract getNormalizedId(): string;

  /**
   * Check if the given MTO ID matches this adapter.
   * Uses getMTOKeys() for case/format-insensitive matching.
   */
  recognizeMTOId(mtoId: string | undefined): boolean {
    if (!mtoId) {
      return false;
    }
    const input = String(mtoId).trim().toUpperCase().replace(/[\s_-]+/g, '');
    return this.getMTOKeys().some(
      (key) => key.toUpperCase().replace(/[\s_-]+/g, '') === input
    );
  }

  /**
   * Extract this adapter's MTO data from a moneyTransferOperators object.
   * Iterates getMTOKeys() to find the first matching key.
   * Returns { data, canonicalKey, rest } or null if no key matched.
   */
  extractMTOData(operators: Record<string, unknown>): {
    data: Record<string, unknown>;
    canonicalKey: string;
    rest: Record<string, unknown>;
  } | null {
    if (!operators) {
      return null;
    }
    for (const key of this.getMTOKeys()) {
      if (operators[key] != null) {
        const { [key]: data, ...rest } = operators;
        return {
          data: data as Record<string, unknown>,
          canonicalKey: this.getNormalizedId(),
          rest,
        };
      }
    }
    return null;
  }
  abstract estimatePrice(
    params: Omit<IEstimatePriceParams, 'mto'>
  ): Promise<IPriceEstimateResult>;
  abstract validate(
    params: Omit<IValidateTransferParams, 'mto'>,
    amlResult: IAMLResult
  ): Promise<IValidationResult>;
  abstract execute(
    params: Omit<IExecuteTransferParams, 'mto'>
  ): Promise<IExecutionResult>;
  abstract isSupported(): boolean;
  abstract getTransactionType?(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined;
  abstract buildAMLParams?(baseParams: {
    transactionType: string;
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
  }): Record<string, unknown>;

  /**
   * Fields that should be promoted from MTO data to beneficiary level.
   * Override in subclasses to add MTO-specific fields.
   */
  protected static readonly COMMON_PROMOTABLE_FIELDS: readonly string[] = [
    'nationality',
    'citizenship',
    'receiverNationality',
  ];

  /**
   * Promote configured fields from MTO data to beneficiary level as-is.
   * Uses PROMOTABLE_FIELDS for the list of keys to promote — extend that
   * array in subclasses to promote additional fields without touching this method.
   */
  protected promoteCommonFieldsFromMTO(
    mtoData: Record<string, unknown> | undefined,
    mappedBeneficiary: IBeneficiaryDetails,
  ): void {
    if (!mtoData) { return; }

    const fields = (this.constructor as typeof MTOBaseAdapter).COMMON_PROMOTABLE_FIELDS;
    const extra: Record<string, string> = {};

    for (const key of fields) {
      if (mtoData[key] != null) {
        extra[key] = String(mtoData[key]);
      }
    }

    if (Object.keys(extra).length > 0) {
      mappedBeneficiary.beneficiary = {
        ...mappedBeneficiary.beneficiary,
        ...extra,
      };
    }
  }

  /**
   * Remove keys with undefined or null values from an object.
   * Used in replace flows to prevent mapped undefined values from overwriting origin data.
   */
  protected stripEmpty<T extends Record<string, unknown>>(obj: T): Partial<T> {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      if (value != null) {
        result[key] = value;
      }
    }
    return result as Partial<T>;
  }

  private static readonly METADATA_KEYS = new Set([
    'createDate', 'updateDate', 'createUser', 'updateUser',
    'approveUser', 'createAndUpdateDetails', 'status', 'userId',
    'identity', 'partyId', 'moneyTransferOperators', 'deliveryOption',
    'accountHolderName','approveDate'
  ]);

  /**
   * Remove API metadata fields that must not be sent back on replace/update calls.
   */
  protected stripMetadata<T extends Record<string, unknown>>(obj: T): Partial<T> {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      if (!MTOBaseAdapter.METADATA_KEYS.has(key)) {
        result[key] = value;
      }
    }
    return result as Partial<T>;
  }

  abstract mapBeneficiaryCreationConfirmationFields(beneficiaryDetails: IBeneficiaryDetails): IBeneficiaryDetails;

  abstract mapBeneficiaryCreationValidationFields(beneficiaryDetails: IBeneficiaryDetails): IBeneficiaryDetails;

  abstract mapBeneficiaryCreationExecutionFields(beneficiaryDetails: IBeneficiaryDetails): IBeneficiaryDetails;

  abstract mapBeneficiaryReplaceExecutionFields(originBeneficiaryDetails: IBeneficiaryDetails, updatedBeneficiaryDetails: IBeneficiaryDetails): IBeneficiaryDetails;

  // ============================================
  // REQUIRED FIELDS METHODS
  // ============================================

  /**
   * Get required fields for beneficiary creation/editing — main entry point.
   *
   * Orchestrates:
   * 1. Validate & normalize params
   * 2. Use provided mtoId or fallback to this adapter's own ID
   * 3. Fetch base field definitions from Firestore
   * 4. Override Firestore fields with live API responses (for bank_deposit / direct_to_acct)
   * 5. Return grouped { commonFields, additionalFields }
   *
   * NOTE: MTO resolution (getSupportedMTOs) is the caller's responsibility.
   * For create/edit flow, the UI hook resolves the default MTO before calling this method.
   * For transfer flow, the selected MTO is passed directly.
   */
  async getRequiredFields(
    params: IRequiredFieldsParams
  ): Promise<IRequiredFieldsResponse> {
    try {
     
      if (!this.areParamsValid(params)) {
        console.warn(`${MTOBaseAdapter.LOG_PREFIX} Invalid parameters for field retrieval`);
        return MTOBaseAdapter.EMPTY_FIELD_RESPONSE;
      }

      const normalizedParams = this.normalizeParams(params);
      const defaultMto = getTransferOptionConstant(TransferOption.MONEYGRAM);

      const { commonFields, mtoFields } = await getBeneficiaryFieldsFromFirestore({
        ...normalizedParams,
        mto: defaultMto,
      });

      let additionalFields: Record<string, any[]> = {};

      if (
        [
          getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT),
          getDeliveryOptionConstant(DeliveryOption.DIRECT_TO_ACCT),
        ].includes(normalizedParams.deliveryOption)
      ) {
        additionalFields = await this.overrideMTOFieldsWithAPI(
          mtoFields,
          defaultMto,
          params
        );
      } else {
        additionalFields = mtoFields;
      }

      return { commonFields, additionalFields };
    } catch (error) {
      console.error(`${MTOBaseAdapter.LOG_PREFIX} Error fetching required fields:`, error);
      throw error;
    }
  }



  /**
   * Get missing fields for a beneficiary.
   * Fetches all required fields via getRequiredFields, then filters out
   * fields that already have values in the beneficiary details.
   */
  async getMissingFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails
  ): Promise<IRequiredFieldsResponse> {
    const defaultMto = getTransferOptionConstant(TransferOption.MONEYGRAM);

    const { commonFields, additionalFields } = await this.getRequiredFields(params);

    const filteredCommon = commonFields.filter(
      (field) => !this.isFieldSatisfied(field, beneficiaryDetails, defaultMto)
    );

    // If any name field is missing, include all name fields
    const finalCommon = this.includeAllNameFieldsIfAnyMissing(filteredCommon, commonFields);

    const filteredAdditional: Record<string, BeneficiaryField[]> = {};
    Object.entries(additionalFields).forEach(([mtoKey, fields]) => {
      const missing = fields.filter(
        (field) =>
          !this.isFieldSatisfied(field, beneficiaryDetails, mtoKey, {
            includeTopLevel: false,
          })
      );
      if (missing.length > 0) {
        filteredAdditional[mtoKey] = this.sortByDisplayOrder(missing);
      }
    });

    return {
      commonFields: this.sortByDisplayOrder(finalCommon),
      additionalFields: filteredAdditional,
    };
  }

  /**
   * If any name field (firstName, fatherName, lastName) is missing,
   * include all name fields to ensure lastName does not contain combined parts.
   */
  protected includeAllNameFieldsIfAnyMissing(
    filteredCommon: BeneficiaryField[],
    allCommonFields: BeneficiaryField[],
  ): BeneficiaryField[] {
    const NAME_FIELDS = ['firstName', 'fatherName', 'lastName'];
    const hasAnyNameMissing = filteredCommon.some(
      (field) => NAME_FIELDS.includes(field.fieldName),
    );
    if (!hasAnyNameMissing) return filteredCommon;

    const missingNameFields = allCommonFields.filter(
      (field) =>
        NAME_FIELDS.includes(field.fieldName) &&
        !filteredCommon.some((f) => f.fieldName === field.fieldName),
    );
    return [...filteredCommon, ...missingNameFields];
  }

  /**
   * Check if a field is satisfied (has a value, is hidden, has a default, and passes validation rules).
   * Hidden fields (visibility: "HD") and fields with defaultValue are
   * always considered satisfied — they never trigger the missing-fields screen.
   */
  protected isFieldSatisfied(
    field: BeneficiaryField,
    beneficiaryDetails: IBeneficiaryDetails,
    mtoKey: string,
    options?: {
      includeTopLevel?: boolean;
    },
  ): boolean {
    // Hidden fields are never "missing" — they're not user-visible
    if (field.visibility === 'HD') return true;
    // Fields with a default value are pre-filled automatically
    if (field.defaultValue != null && field.defaultValue !== '') return true;
    const value = getFieldValueFromBeneficiary(
      beneficiaryDetails,
      field,
      mtoKey,
      this.getFieldNameAliases(),
      this.getNestedFieldAliases(),
      options,
    );
    if (!this.hasFieldValue(value)) return false;
    return (
      this.matchesFieldRegex(field, value) &&
      this.matchesFieldSizeConstraints(field, value)
    );
  }

  /**
   * Whether a field is required. A field is required when its visibility is
   * REQUIRED (or missing, treated as required by default). Optional fields
   * (visibility "OPT") never trigger the missing-fields screen on their own.
   */
  protected isFieldRequired(field: BeneficiaryField): boolean {
    return (
      field.visibility === api.CONSTANTS.MONEYGRAM_FIELDS_VISIBILITY.REQUIRED ||
      !field.visibility
    );
  }

  /**
   * Override in subclasses to provide adapter-specific field name aliases.
   * Maps API field names to alternative stored names in the MTO object.
   * e.g. TransFast: { payer: ['payerId', 'PayerId', 'PayingBranchId'] }
   */
  protected getFieldNameAliases(): Record<string, string[]> | undefined {
    return undefined;
  }

  /**
   * Override in subclasses to provide adapter-specific nested field aliases.
   * Maps flat API field names to nested paths in the MTO object.
   * e.g. H2H: { beneficiaryWalletOperator: { parent: 'wallet', key: 'walletOperator' } }
   */
  protected getNestedFieldAliases(): Record<string, { parent: string; key: string }> | undefined {
    return undefined;
  }

  /**
   * Check if beneficiary has all required fields for the given route.
   * Delegates to getMissingFields.
   */
  async hasRequiredFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails
  ): Promise<{
    hasMissingFields: boolean;
    commonFields: BeneficiaryField[];
    additionalFields: Record<string, BeneficiaryField[]>;
  }> {
    try {
      const { commonFields, additionalFields } =
        await this.getMissingFields(params, beneficiaryDetails);

      // Only required missing fields should trigger the missing-details screen.
      // If every missing field is optional, treat the beneficiary as complete.
      const hasMissingFields =
        commonFields.some((field) => this.isFieldRequired(field)) ||
        Object.values(additionalFields).some((fields) =>
          fields.some((field) => this.isFieldRequired(field)),
        );

      return {
        hasMissingFields,
        commonFields,
        additionalFields,
      };
    } catch (error) {
      console.error(
        `${MTOBaseAdapter.LOG_PREFIX} Error validating required fields:`,
        error instanceof Error ? error.message : error
      );
      return {
        hasMissingFields: false,
        commonFields: [],
        additionalFields: {},
      };
    }
  }

  /**
   * Get beneficiary MTO info fields for the details form.
   * Calls getRequiredFields, fills values from beneficiary details,
   * and returns grouped fields with initial values and disabled field names.
   */
  async getBeneficiaryMtoInfoFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails,
  ): Promise<{
    groupedFields: IRequiredFieldsResponse;
    initialValues: Record<string, any>;
    disabledFieldNames: string[];
  }> {
    const {commonFields, additionalFields} =
      await this.getRequiredFields(params);

    // getRequiredFields uses a shared Firestore key ('moneygram') for all MTOs,
    // so we take all additionalFields values rather than filtering by adapter key.
    let mtoKey = this.getNormalizedId();

    // For bank_deposit (non-H2H), use MoneyGram's value 
    const useMoneygram =
        beneficiaryDetails.deliveryOption?.toLowerCase() === 'bank_deposit' && mtoKey?.toUpperCase() !== 'H2H';

    const mtoFields = Object.values(additionalFields).flat() as BeneficiaryField[];
    const filteredAdditional: Record<string, BeneficiaryField[]> =
      mtoFields.length > 0 ? {[mtoKey]: mtoFields} : {};

    const allFields = [...commonFields, ...mtoFields];

    const initialValues: Record<string, any> = {};
    const disabledFieldNames: string[] = [];

    allFields.forEach((field) => {
      const existing = getFieldValueFromBeneficiary(
        beneficiaryDetails,
        field,
        //mto
        useMoneygram?"moneygram":mtoKey,
        this.getFieldNameAliases(),
        this.getNestedFieldAliases(),
        {includeTopLevel: !field.isAdditionalField},
      );
      initialValues[field.fieldName] =
        existing != null ? existing : (field.defaultValue ?? '');

      if (existing != null && String(existing).length > 0) {
        disabledFieldNames.push(field.fieldName);
      }
    });

    return {
      groupedFields: {commonFields, additionalFields: filteredAdditional},
      initialValues,
      disabledFieldNames,
    };
  }

  // ============================================
  // REQUIRED FIELDS PRIVATE HELPERS
  // ============================================

  /**
   * Validate that all required parameters are provided
   */
  protected areParamsValid(params: IRequiredFieldsParams): boolean {
    return !!(
      params?.countryCode &&
      params?.currencyCode &&
      params?.deliveryOption
    );
  }

  /**
   * Normalize route parameters to lowercase for consistent lookup
   */
  protected normalizeParams(params: IRequiredFieldsParams): {
    country: string;
    currency: string;
    deliveryOption: string;
  } {
    return {
      country: params.countryCode.toLowerCase(),
      currency: params.currencyCode.toLowerCase(),
      deliveryOption: params.deliveryOption.toLowerCase(),
    };
  }

  /**
   * Override Firestore MTO fields with API responses.
   * For bank_deposit (non-H2H), uses MoneyGram's service for the API call.
   * For other delivery options, uses this adapter's own service.
   * Falls back to Firestore fields if API call fails or returns no data.
   */
  protected async overrideMTOFieldsWithAPI(
    mtoFields: Record<string, any[]>,
    selectedMto: string,
    params: IRequiredFieldsParams
  ): Promise<Record<string, any[]>> {
    const overriddenFields: Record<string, any[]> = { ...mtoFields };

    try {
      const adapterContext = {
        country: params.countryCode.toLowerCase(),
        currency: params.currencyCode.toLowerCase(),
        deliveryOption: params.deliveryOption.toLowerCase(),
        mtoType: selectedMto,
        bankId: params.bankId,
      };

      // For bank_deposit (non-H2H), use MoneyGram's service for the API call
      const useMoneygram =
        adapterContext.deliveryOption === 'bank_deposit' && adapterContext.mtoType.toUpperCase() !== 'H2H';

      let service: IMTOService;
      if (useMoneygram) {
        adapterContext.mtoType = 'moneygram';
        if (!MTOBaseAdapter.moneyGramService) {
          MTOBaseAdapter.moneyGramService = new MoneyGramService();
        }
        service = MTOBaseAdapter.moneyGramService;
      } else {
        service = this.service;
      }

      if (!service.getRequiredFields) {
        return overriddenFields;
      }

      const apiResponse = await service.getRequiredFields(adapterContext) || [];

      overriddenFields[selectedMto] = mergeFieldsBySpecificity([
        apiResponse,
        mtoFields[selectedMto],
      ]);

    } catch (error) {
      throw error; // Let the caller handle it (e.g. show generic error message)
    }

    return overriddenFields;
  }

  /**
   * Sort fields by displayOrder (ascending)
   */
  protected sortByDisplayOrder(fields: BeneficiaryField[]): BeneficiaryField[] {
    return [...fields].sort((a, b) => {
      const orderA = a.displayOrder ?? MTOBaseAdapter.DEFAULT_DISPLAY_ORDER;
      const orderB = b.displayOrder ?? MTOBaseAdapter.DEFAULT_DISPLAY_ORDER;
      return orderA - orderB;
    });
  }

  /**
   * Check if a field value is considered "present" (not empty)
   */
  protected hasFieldValue(value: unknown): boolean {
    return value !== undefined && value !== null && value !== '';
  }

  /**
   * Extract validation regex from field.
   * Handles direct regex fields and validations array with type='regex'.
   */
  protected extractValidationRegex(field: {
    validationRegEx?: string;
    validationRegex?: string;
    fieldValidation?: string;
    validations?: Array<{
      type?: string;
      expression?: string;
    }>;
  }): string | undefined {
    if (
      field.validationRegEx ||
      field.validationRegex ||
      field.fieldValidation
    ) {
      return (
        field.validationRegEx || field.validationRegex || field.fieldValidation
      );
    }

    const regexValidation = Array.isArray(field.validations)
      ? field.validations.find(
          (validation) =>
            String(validation?.type || '').toLowerCase() === 'regex',
        )
      : undefined;

    return regexValidation?.expression;
  }

  /**
   * If a field defines a validation regex, value must match it.
   * Invalid regex patterns are ignored to avoid blocking beneficiary completion.
   */
  protected matchesFieldRegex(field: BeneficiaryField, value: unknown): boolean {
    const validationRegex = this.extractValidationRegex(field);
    if (!validationRegex) return true;

    try {
      const regex = new RegExp(validationRegex);
      return regex.test(String(value));
    } catch {
      console.warn(
        `${MTOBaseAdapter.LOG_PREFIX} Invalid validation regex for field "${field.fieldName}": ${validationRegex}`,
      );
      return true;
    }
  }

  /**
   * If a field defines min/max size, value length must stay within bounds.
   */
  protected matchesFieldSizeConstraints(
    field: BeneficiaryField,
    value: unknown,
  ): boolean {
    const fieldLength = String(value).length;
    const minSize = this.normalizeFieldSize(field.fieldMin);
    const maxSize = this.normalizeFieldSize(field.fieldMax);

    if (minSize != null && fieldLength < minSize) return false;
    if (maxSize != null && fieldLength > maxSize) return false;
    return true;
  }

  /**
   * Normalize field size values to numbers.
   */
  protected normalizeFieldSize(value: number | string | undefined): number | undefined {
    if (value === undefined || value === null || value === '') return undefined;

    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  /**
   * Extract promo code data from validation result
   * Default implementation - should be overridden by adapters
   */
  extractPromoCodeData(
    validationResult: IValidationResult,
    promoCode?: string,
    isReferralCode?: boolean
  ): IPromoCodeData {
    const body =
      (validationResult.validateResponse as Record<string, unknown>) || {};

    return {
      discount: 0,
      isValidPromoCode: false,
      extractedData: {
        validateResponse: body,
        resultData: {},
      },
    };
  }
  async getPurposeOfTransferOptions(
    country?: string,
    currency?: string,
    deliveryOption?: string
  ): Promise<Array<{ value: string; labelKey: string }>> {
    try {
      const response = await api.API_Calls.Transfers.getPurposeOfTransferList({
        country: String(country || ''),
        currency: String(currency || ''),
        deliveryOption: String(deliveryOption || ''),
        mtoType: String(this.getMTOEnum()),
      });

      const payload = response?.body ?? response;
      const rawOptions = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.purposeOfTransferOptions)
          ? payload.purposeOfTransferOptions
          : Array.isArray(payload?.data)
            ? payload.data
            : [];

      return rawOptions
        .map((item: Record<string, unknown>) => ({
          value: String(item?.value ?? item?.code ?? item?.purposeCode ?? ''),
          labelKey: String(
            item?.labelKey ?? item?.translationKey ?? item?.label ?? item?.value ?? ''
          ),
        }))
        .filter((item: { value: string; labelKey: string }) => {
          return Boolean(item.value && item.labelKey);
        });
    } catch (error) {
      console.error('Error fetching Purpose of Transfer options:', error);
      return [];
    }
  }
}
