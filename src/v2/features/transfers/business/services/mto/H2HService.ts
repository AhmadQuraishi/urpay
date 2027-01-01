/**
 * H2H Service
 *
 * API layer only - handles API calls for H2H transfers.
 * No business logic, no transformations.
 */

import api from 'urpay/api';
import { MTOBaseService } from './base/MTOBaseService';
import {
  IH2HEstimateResponse,
  IH2HValidateResponse,
  IH2HExecuteResponse,
} from '../../types';
import {
  GetRequiredFieldsContext,
  RequiredFieldsResponse,
} from '../../types/RequiredFieldTypes';
import type { BeneficiaryField } from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';

/**
 * H2H Service
 *
 * Handles API calls only.
 */
export class H2HService extends MTOBaseService {
  /**
   * Estimate price - API call only
   */
  async estimatePrice(params: any): Promise<IH2HEstimateResponse> {
    return this.callEstimatePriceAPI(
      async () => {
        if (!api?.API_Calls?.TahweelAlrajhi?.getH2HPriceEstimate) {
          throw new Error('H2H API not available');
        }
        return api.API_Calls.TahweelAlrajhi.getH2HPriceEstimate(params);
      },
      null,
      'H2H API not available'
    );
  }

  /**
   * Validate transfer - API call only
   */
  async validate(params: any): Promise<IH2HValidateResponse> {
    const result = await this.callValidateAPI(
      async () => {
        if (!api?.API_Calls?.TahweelAlrajhi?.validateH2HTransfer) {
          throw new Error('H2H API not available');
        }
        return api.API_Calls.TahweelAlrajhi.validateH2HTransfer(params);
      },
      null,
      'H2H API not available'
    );
    return {
      body: result.body,
      token: result.token,
    };
  }

  /**
   * Execute transfer - API call only
   */
  async execute(params: any): Promise<IH2HExecuteResponse> {
    return this.callExecuteAPI(
      async () => {
        if (!api?.API_Calls?.TahweelAlrajhi?.executeH2HTransfer) {
          throw new Error('H2H API not available');
        }
        return api.API_Calls.TahweelAlrajhi.executeH2HTransfer(params);
      },
      null,
      'H2H API not available'
    );
  }
  /**
   * Get H2H required fields (moved from BeneficiaryService).
   *
   * Same signature/behavior: thin passthrough to MTOAPI.getH2HRequiredFields.
   */
  async getH2HRequiredFields(params: any): Promise<any> {
    return api.API_Calls.Beneficiaries.getH2HRequiredFields(params);
  }

  /**
   * Get H2H required fields for beneficiary creation
   * Maps response to BeneficiaryField structure (same as Firestore) for form rendering
   */
  async getRequiredFields(
    context: GetRequiredFieldsContext
  ): Promise<RequiredFieldsResponse> {
    try {
      let response = {} as any;

      if (context.deliveryOption.toUpperCase() === 'BANK_DEPOSIT') {
        // Call API with required parameters
        response = await api.API_Calls.Beneficiaries.getH2HRequiredFields({
          country: context.country.toUpperCase(),
          deliveryOption: context.deliveryOption.toUpperCase(),
          mtoType: 'H2H' as const, // H2H service always uses H2H type
          bankId: context.bankId || '',
        });
      } else {
        response = await api.API_Calls.Beneficiaries.getH2HWalletRequiredFields(
          {
            countryIso3Code: context.country.toUpperCase(),
            currencyIso3Code: context.currency.toUpperCase(),
            deliveryOptionCode: context.deliveryOption.toUpperCase(),
          }
        );
      }
      const responseBody = response?.body;
      const apiFields = Array.isArray(response)
        ? response
        : Array.isArray(responseBody)
          ? responseBody
          : Array.isArray(responseBody?.requiredFields)
            ? responseBody.requiredFields
            : [];

      if (apiFields.length === 0) {
        console.warn('[H2HService] No required fields returned from API');
        throw new Error('No required fields returned from API');
      }
      // Map to BeneficiaryField structure for consistency
      const mappedFields: BeneficiaryField[] = apiFields.map((field: any) => {
        const rawType =
          field.fieldDataType || field.dataType || field.uiFieldType;

        return {
          fieldName: field.fieldName || field.name || field.xmlTag,
          creationFieldName: field.creationName,
          fieldLabel: this.extractFieldLabel(field),
          visibility: field.creationName? 'HD': this.mapVisibility(field.visibility || field.required),
          dataType: this.mapDataType(rawType),
          fieldMax: this.parseFieldSize(
            field.fieldMax,
            field.maxLength,
            field.fieldMaxSize,
            field.length
          ),
          fieldMin: this.parseFieldSize(
            field.fieldMin,
            field.minLength,
            field.fieldMinSize
          ),
          enumerated:
            this.isListType(rawType) &&
            this.mapEnumeratedValues(field).length > 0,
          enumeratedValues: this.mapEnumeratedValues(field),
          validationRegEx: this.extractValidationRegex(field),
          displayOrder: field.displayOrder || 0,
          mtoKey: 'H2H',
          isAdditionalField: true,
          exampleFormat: this.extractExampleFormatOrHint({
            field,
            mto: 'H2H',
            country: context.country.toUpperCase(),
          }),
          dependentFields: (field.conditions ?? []).map((condition: any) => ({
            values: (condition.valueList ?? []).map((item: any) => item.value),
            fields: (condition.dependentFieldList ?? []).map(
              (dependentField: any) => dependentField.fieldName
            ),
          }))
        };
      });

      //  bankCode field for Banck deposit delivery option
      if (context.deliveryOption.toUpperCase() === 'BANK_DEPOSIT') {
        mappedFields.push({
          dataType: 'LIST',
          displayOrder: -1,
          fieldLabel: 'Receiver Bank Code',
          fieldName: 'bankCode',
          parameters: {
            required: ['countryISOCode', 'mtoType'],
          },
          url: 'v1/international-transfers/banks?include-third-party=true',
          visibility: 'REQ',
          enumerated: false,
          enumeratedValues: [],
          mtoKey: 'H2H',
          isAdditionalField: true,
        });
      }
      // Sort by displayOrder
      mappedFields.sort(
        (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
      );

      return mappedFields;
    } catch (error) {
      console.error('[H2HService] Error fetching required fields:', error);
      throw error; // Rethrow to let the caller handle it
    }
  }

  private parseFieldSize(...values: any[]): number | undefined {
    const firstDefined = values.find(
      (value) => value !== undefined && value !== null && value !== ''
    );
    if (firstDefined === undefined) {
      return undefined;
    }

    const parsed = Number(firstDefined);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
}
