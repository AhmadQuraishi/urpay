/**
 * Western Union Service
 *
 * API layer only - handles API calls for Western Union.
 * No business logic, no transformations.
 */

import api from 'urpay/api';
import { MTOBaseService } from './base/MTOBaseService';
import {
  GetRequiredFieldsContext,
  RequiredFieldsResponse,
} from '../../types/RequiredFieldTypes';
import type { BeneficiaryField } from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';

/**
 * Western Union Service
 *
 * Handles API calls only.
 */
export class WUService extends MTOBaseService {
  /**
   * Estimate price - API call only
   */
  async estimatePrice(params: any): Promise<any> {
    return this.callEstimatePriceAPI(
      async () => {
        if (!api?.API_Calls?.WesternUnion?.estimatePrice) {
          throw new Error('Western Union API not available');
        }
        return api.API_Calls.WesternUnion.estimatePrice(params);
      },
      null,
      'Western Union API not available'
    );
  }

  /**
   * Validate transfer - API call only
   */
  async validate(params: any): Promise<any> {
    return this.callValidateAPI(
      async () => {
        if (!api?.API_Calls?.WesternUnion?.validateWUTransfer) {
          throw new Error('Western Union API not available');
        }
        return api.API_Calls.WesternUnion.validateWUTransfer(params);
      },
      null,
      'Western Union API not available'
    );
  }

  /**
   * Execute transfer - API call only
   */
  async execute(params: any): Promise<any> {
    return this.callExecuteAPI(
      async () => {
        if (!api?.API_Calls?.WesternUnion?.executeWesternUnionTransfer) {
          throw new Error('Western Union API not available');
        }
        return api.API_Calls.WesternUnion.executeWesternUnionTransfer(params);
      },
      null,
      'Western Union API not available'
    );
  }

  /**
   * Get required fields for Western Union transfers
   * Maps response to BeneficiaryField structure (same as Firestore) for form rendering
   */
  async getRequiredFields(
    context: GetRequiredFieldsContext
  ): Promise<RequiredFieldsResponse> {
    try {
      const response = await api.API_Calls.WesternUnion.getRequiredFields({
        countryIso3Code: context.country.toUpperCase(),
        currencyIso3Code: context.currency.toUpperCase(),
        deliveryOptionCode: context.deliveryOption.toUpperCase(),
        mtoCode: 'WesternUnion',
      });
      const body = response?.body;
      const details = body?.fieldsDetails;

      const apiFields = Array.isArray(response)
        ? response
        : Array.isArray(body)
        ? body
        : Array.isArray(body?.fields)
        ? body.fields
        : details && typeof details === 'object'
        ? Object.values(details).flatMap((group: any) =>
            Array.isArray(group?.fields) ? group.fields : []
          )
        : [];

      // Map to BeneficiaryField structure for consistency
      const mappedFields: BeneficiaryField[] = apiFields.map(
        (field: any, index: number) => ({
          fieldName: this.extractFieldName(
            field.fieldName || field.name || field.xmlTag
          ),
          fieldLabel: this.extractFieldLabel(field),
          visibility: this.mapVisibility(field.visibility || field.required),
          dataType: this.mapDataType(field.dataType || field.uiFieldType),
          fieldMax: field.fieldMax || field.maxLength || field.length,
          fieldMin: field.fieldMin || field.minLength,
          enumerated: this.isListType(field.dataType || field.uiFieldType),
          enumeratedValues: this.mapEnumeratedValues(field),
          validationRegEx: this.extractValidationRegex(field),
          displayOrder: field.displayOrder || index,
          isAdditionalField: true,
          exampleFormat: this.extractExampleFormatOrHint({
            field,
            mto: 'WU',
            country: context.country.toUpperCase(),
          }),
        })
      );

      // Sort by displayOrder
      mappedFields.sort(
        (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
      );

      return mappedFields;
    } catch (error) {
      console.warn('[WUService] Error fetching required fields:', error);
      throw error;
    }
  }
}
