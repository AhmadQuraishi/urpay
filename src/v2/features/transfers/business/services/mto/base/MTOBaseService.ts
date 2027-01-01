/**
 * MTO Base Service
 *
 * Base class for all MTO services.
 * Services handle API calls only - no business logic.
 */

import { IAMLResult } from '../../../types';
import { IMTOService } from './IMTOService';
import {
  GetRequiredFieldsContext,
  RequiredFieldsResponse,
} from '../../../types/RequiredFieldTypes';
import api from 'urpay/api';
import languageUtil from 'urpay/utils/languageUtil';
import i18n from 'src/i18next/i18n';

export interface IRewardsEligibilityParams {
  deliveryOption: string;
  countryCode: string;
  mto: string;
  transactionAmount: number;
}

export interface IAMLCheckParams {
  transactionType: string;
  sendAmount: number;
  sendCurrency: string;
  senderInfo: { walletNumber: string };
  receiverInfo: {
    benificaryId: string;
    relationship: string;
    purposeOfTransaction: string;
    nickname: string;
    fatherName?: string;
    grandFatherName?: string;
    firstNameMG?: string;
    lastNameMG?: string;
    nameInLocalTransfer: string;
    country: string;
    currency: string;
    mobileNumber?: string; // Match legacy: concatenated receiverPhoneCountryCode + mobile
  };
  sanctionToken: string;
  amlExtraData?: Record<string, unknown>;
}

/**
 * MTO Base Service
 *
 * Provides common API patterns and utilities.
 * All MTO services should extend this class.
 */
export abstract class MTOBaseService implements IMTOService {
  /**
   * Handle API error response
   */
  protected handleAPIError(response: any, defaultMessage: string): never {
    throw new Error(response.errorCode || defaultMessage);
  }

  /**
   * Check if API response has error
   */
  protected hasError(response: any): boolean {
    return response?.withError === true;
  }

  /**
   * Get API response body
   */
  protected getResponseBody(response: any): any {
    return response?.body || response;
  }

  /**
   * Set API header
   */
  protected setHeader(key: string, value: string): void {
    if (api) {
      api.setHeaderData({ [key]: value });
    }
  }

  /**
   * Generic API call handler for estimatePrice
   * Handles common pattern: check API availability, call API, check error, return response
   *
   * @param apiCall - Function that makes the API call
   * @param apiPath - Path to check for API availability (e.g., API.API_Calls.WesternUnion.estimatePrice)
   * @param errorMessage - Error message if API not available
   * @param throwOnError - If true, throws error on API error. If false, returns error object (default: false)
   * @returns API response body or error object
   */
  protected async callEstimatePriceAPI(
    apiCall: () => Promise<any>,
    apiPath: any,
    errorMessage: string,
    throwOnError: boolean = false
  ): Promise<any> {
    // Some callers intentionally pass null and validate API availability inside apiCall.
    if (apiPath !== null && apiPath !== undefined && !apiPath) {
      throw new Error(errorMessage);
    }

    const response = await apiCall();

    if (this.hasError(response)) {
      if (throwOnError) {
        const error = new Error(
          response.errorCode ||
            response.description ||
            errorMessage.replace(' not available', ' failed')
        );
        (error as any).errorCode = response.errorCode;
        (error as any).response = response;
        (error as any).withError = true;
        throw error;
      }
      this.handleAPIError(
        response,
        errorMessage.replace(' not available', ' failed')
      );
    }

    return this.getResponseBody(response);
  }

  /**
   * Generic API call handler for validate
   * Handles common pattern: check API availability, call API, check error, return response with token
   *
   * @param apiCall - Function that makes the API call
   * @param apiPath - Path to check for API availability
   * @param errorMessage - Error message if API not available
   * @returns API response with body and token, or error object
   */
  protected async callValidateAPI(
    apiCall: () => Promise<any>,
    apiPath: any,
    errorMessage: string
  ): Promise<{
    body?: any;
    token?: string;
    withError?: boolean;
    errorCode?: string;
  }> {
    // Some callers intentionally pass null and validate API availability inside apiCall.
    if (apiPath !== null && apiPath !== undefined && !apiPath) {
      throw new Error(errorMessage);
    }

    const response = await apiCall();

    if (this.hasError(response)) {
      return {
        withError: true,
        errorCode:
          response.errorCode ||
          errorMessage.replace(' not available', ' failed'),
      };
    }

    return {
      body: response.body,
      token: response.token || response.body?.token,
    };
  }

  /**
   * Generic API call handler for execute
   * Handles common pattern: check API availability, call API, check error, return response
   *
   * @param apiCall - Function that makes the API call
   * @param apiPath - Path to check for API availability
   * @param errorMessage - Error message if API not available
   * @returns API response body or error object
   */
  protected async callExecuteAPI(
    apiCall: () => Promise<any>,
    apiPath: any,
    errorMessage: string
  ): Promise<any> {
    // Some callers intentionally pass null and validate API availability inside apiCall.
    if (apiPath !== null && apiPath !== undefined && !apiPath) {
      throw new Error(errorMessage);
    }

    const response = await apiCall();

    if (this.hasError(response)) {
      return {
        withError: true,
        errorCode:
          response.errorCode ||
          errorMessage.replace(' not available', ' failed'),
      };
    }

    return this.getResponseBody(response);
  }

  /**
   * Generic API call handler for GET operations (getAgentId, etc.)
   * Handles common pattern: check API availability, call API, check error, return response
   * Similar to callEstimatePriceAPI but semantically correct for GET operations
   *
   * @param apiCall - Function that makes the API call
   * @param apiPath - Path to check for API availability
   * @param errorMessage - Error message if API not available
   * @param throwOnError - If true, throws error on API error. If false, returns error object (default: false)
   * @returns API response body or error object
   */
  protected async callGetAPI(
    apiCall: () => Promise<any>,
    apiPath: any,
    errorMessage: string,
    throwOnError: boolean = false
  ): Promise<any> {
    // Some callers intentionally pass null and validate API availability inside apiCall.
    if (apiPath !== null && apiPath !== undefined && !apiPath) {
      throw new Error(errorMessage);
    }

    const response = await apiCall();

    if (this.hasError(response)) {
      if (throwOnError) {
        const error = new Error(
          response.errorCode ||
            response.description ||
            errorMessage.replace(' not available', ' failed')
        );
        (error as any).errorCode = response.errorCode;
        (error as any).response = response;
        (error as any).withError = true;
        throw error;
      }
      this.handleAPIError(
        response,
        errorMessage.replace(' not available', ' failed')
      );
    }

    return this.getResponseBody(response);
  }

  /**
   * Execute AML transaction check (shared by all MTOs)
   * API call only - no business logic
   */
  async executeAMLCheck(params: IAMLCheckParams): Promise<IAMLResult> {
    try {
      // Match legacy: pass only the fields that legacy code passes
      // The API mapping layer expects counterCountry and amlTransactionCheckId but legacy doesn't pass them
      // Using 'as any' to bypass TypeScript type checking since legacy works without these fields
      this.setHeader(
        api.CONSTANTS.REQUEST_HEADERS.X_SANCTION_TOKEN,
        params?.sanctionToken
      );

      const response = await api.API_Calls.MoneyGram.excuteAMLTrnasactionCheck({
         ...params,
        transactionType: params.transactionType,
        // Ensure sendAmount is a number, not a string (match legacy behavior)
        sendAmount: Number(params.sendAmount),
        sendCurrency: params.sendCurrency,
        senderInfo: params.senderInfo,
        receiverInfo: params.receiverInfo,
      } as any);

      if (response?.withError === true) {
        return {
          withError: true,
          errorCode: response.errorCode,
          ...response,
        };
      }

      if (response.body?.amlSecurityToken) {
        api.setHeaderData({
          xAmlSecurityToken: response.body.amlSecurityToken,
        });
      }

      return {
        withError: false,
        amlSecurityToken: response.body?.amlSecurityToken,
        amlTransactionCheckId: response.body?.amlTransactionCheckId,
        amlTransactionCheckStatus: response.body?.amlTransactionCheckStatus,
        body: response.body,
      };
    } catch (error: any) {
      return {
        withError: true,
        errorCode: error?.errorCode || 'AML_CHECK_FAILED',
      };
    } finally {
      if (api) {
        this.setHeader(api.CONSTANTS.REQUEST_HEADERS.X_SANCTION_TOKEN, '');
      }
    }
  }

  /**
   * Check rewards/cashback eligibility.
   * Default implementation calls Games.rewardsEligibility API.
   * Note: Returns false early if transactionAmount is invalid (<= 0) to avoid API errors.
   */
  async checkRewardsEligibility(
    params: IRewardsEligibilityParams
  ): Promise<boolean> {
    // Validate transaction amount - must be > 0 to avoid API errors
    const transactionAmount = Number(params.transactionAmount) || 0;
    if (!transactionAmount || transactionAmount <= 0) {
      return false;
    }

    try {
      if (!api) {
        return false;
      }
      const response = await api.API_Calls.Games.rewardsEligibility({
        deliveryOption: params.deliveryOption || '',
        countryIsoCode: params.countryCode || '',
        mto: params.mto || '',
        transactionAmount,
      });
      return response?.withError !== true;
    } catch (error) {
      return false;
    }
  }

  /**
   * ============================================================================
   * Field Mapping Utilities (shared across all MTO services)
   * ============================================================================
   */

  /**
   * Normalize data type from various API formats
   * Maps to form-specific types used by UI renderers: select, text, number, date, etc.
   */
  protected mapDataType(rawType: any): string {
    const normalized = String(rawType || '').toUpperCase();
    const typeMap: Record<string, string> = {
      LIST: 'select',
      TEXTFIELD: 'string',
      TEXT: 'string',
      STRING: 'text',
      NUMERIC: 'number',
      NUMBER: 'number',
      DATE: 'date',
      DATETIME: 'datetime',
      TEXTAREA: 'textarea',
      EMAIL: 'email',
      PHONE: 'phone',
    };
    return typeMap[normalized] || 'text';
  }

  /**
   * Check if a data type is LIST (for enumerated values)
   */
  protected isListType(rawType: any): boolean {
    return String(rawType || '').toUpperCase() === 'LIST';
  }

  /**
   * Normalize visibility/required status
   * Maps M/REQ/REQUIRED → REQ, HD/HIDDEN → HD, others → OPT.
   * When visibility is not provided in the response, defaults to REQ (required).
   */
  protected mapVisibility(rawVisibility: any): string {
    // If visibility is not present in the response, treat the field as required.
    if (rawVisibility === undefined || rawVisibility === null) {
      return 'REQ';
    }

    const normalized = String(rawVisibility).toUpperCase();

    if (
      normalized === 'M' ||
      normalized === 'REQ' ||
      normalized === 'REQUIRED'
    ) {
      return 'REQ';
    }

    if (normalized === 'HD' || normalized === 'HIDDEN') {
      return 'HD';
    }

    return 'OPT';
  }

  /**
   * Extract last segment from dot-notation field names
   * E.g., "receiver.wallet.serviceProviderCode" → "serviceProviderCode"
   */
  protected extractFieldName(fieldPath: string): string {
    if (!fieldPath) return '';
    const parts = String(fieldPath).split('.');
    return parts[parts.length - 1];
  }

  /**
   * Extract validation regex from field
   * Handles direct regex fields and validations array with type='regEx'
   */
  protected extractValidationRegex(field: any): string | undefined {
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
          (validation: any) =>
            String(validation?.type || '').toLowerCase() === 'regex'
        )
      : undefined;

    return regexValidation?.expression;
  }

  /**
   * Extract label  from field
   *
   */
  protected extractFieldLabel(field: any): string | undefined {
    return field.fieldLabel || field.label || field.fieldName || field.name;
  }

  /**
   * Extract label  from field
   *
   */
  protected extractExampleFormatOrHint({
    field,
    mto,
    country,
  }: {
    field: any;
    mto: string;
    country: string;
  }): string | undefined {
    if (
      (field?.fieldName as string)?.includes('mobile') ||
      (field?.fieldName as string)?.includes('phone') ||
      (field?.name as string)?.includes('phone') ||
      (field?.name as string)?.includes('mobile')
    ) {
      const key = `beneficiaries.creation.${country}.${mto}.${field.fieldName || field.name}.description`
      if (i18n.exists(key)) return key;
      else {
      console.log("🚀 ~ MTOBaseService ~ extractExampleFormatOrHint ~ key:", key)
      }
    }
    return (
      field.exampleFormat ||
      (languageUtil.isRTL()
        ? field.fieldDescriptionAr
        : field.fieldDescriptionEn)
    );
  }

  /**
   * Map enumerated values from various API formats
   * Handles multiple formats: listValue, enumeratedValues, allowableValues
   * Returns normalized {label, value} objects
   */
  protected mapEnumeratedValues(field: any): Array<any> {
    const rawValues = Array.isArray(field.listValue)
      ? field.listValue
      : Array.isArray(field.allowableValues)
      ? field.allowableValues
      : field.enumeratedValues?.enumeratedValueInfo ||
        field.enumeratedValues ||
        [];

    const fieldType =
      field.fieldDataType || field.dataType || field.uiFieldType;

    if (!this.isListType(fieldType) || !Array.isArray(rawValues)) {
      return [];
    }

    return rawValues.map((item: any) => {
      // Handle {label, value} format (WU, TransFast)
      if ('label' in item && 'value' in item) {
        return {
          label: item.label,
          value: item.value,
          displayOrder: item.displayOrder,
        };
      }

      // Handle {code, nameEn, nameAr, displayOrder} format (H2H, Ria)
      if ('code' in item || 'nameEn' in item) {
        return {
          code: item.code || item.valueCode || item.value,
          nameEn: item.nameEn || item.valueDescriptionEn || item.label,
          nameAr: item.nameAr || item.valueDescriptionAr,
          displayOrder: item.displayOrder,
        };
      }

      // WU format: {displayValue, id}
      return {
        label: item.displayValue || item.nameEn || item.name || item.id,
        value: item.id || item.code || item.displayValue,
      };
    });
  }

  abstract estimatePrice(params: any): Promise<any>;
  abstract validate(params: any): Promise<any>;
  abstract execute(params: any): Promise<any>;
  abstract getRequiredFields(
    context: GetRequiredFieldsContext
  ): Promise<RequiredFieldsResponse>;
}
