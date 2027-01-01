/**
 * TransFast Service
 *
 * API layer only - handles API calls for TransFast transfers.
 * No business logic, no transformations.
 */

import api from 'urpay/api';
import { MTOBaseService } from './base/MTOBaseService';
import {
  ITransFastEstimateResponse,
  ITransFastValidateResponse,
  ITransFastExecuteResponse,
} from '../../types';
import {
  GetRequiredFieldsContext,
  RequiredFieldsResponse,
} from '../../types/RequiredFieldTypes';

// BeneficiaryField type - imported from API layer
type BeneficiaryField = any;
type SelectOption = { value: string; label: string; [key: string]: any };

/**
 * TransFast Service
 *
 * Handles API calls only.
 */
export class TransFastService extends MTOBaseService {
  /**
   * Estimate price - API call only
   */
  async estimatePrice(params: any): Promise<ITransFastEstimateResponse> {
    return this.callEstimatePriceAPI(
      async () => {
        if (!api?.API_Calls?.Transfast?.getTransFastPriceEstimate) {
          throw new Error('TransFast API not available');
        }
        return api.API_Calls.Transfast.getTransFastPriceEstimate(params);
      },
      null,
      'TransFast API not available'
    );
  }

  /**
   * Validate transfer - API call only
   */
  async validate(params: any): Promise<ITransFastValidateResponse> {
    return this.callValidateAPI(
      async () => {
        if (!api?.API_Calls?.Transfast?.validateTransFastTransfer) {
          throw new Error('TransFast API not available');
        }
        return api.API_Calls.Transfast.validateTransFastTransfer(params);
      },
      null,
      'TransFast API not available'
    );
  }

  /**
   * Execute transfer - API call only
   */
  async execute(params: any): Promise<ITransFastExecuteResponse> {
    return this.callExecuteAPI(
      async () => {
        if (!api?.API_Calls?.Transfast?.executeTransFastTransfer) {
          throw new Error('TransFast API not available');
        }
        return api.API_Calls.Transfast.executeTransFastTransfer(params);
      },
      null,
      'TransFast API not available'
    );
  }

  /**
   * Get Transfast required fields for beneficiary creation
   * Maps response to BeneficiaryField structure (same as Firestore) for form rendering
   *
   * Transfast API response structure:
   * - mtoFieldName: Transfast-specific field identifier
   * - fieldName: Normalized field name for form binding
   * - fieldDataType: LIST, TEXT, NUMBER, etc.
   * - fieldDescriptionEn/Ar: Bilingual field labels
   * - allowableValues: Array of {code, nameEn, nameAr, displayOrder} for LIST types
   * - fieldRegion: MASTER or DETAIL (determines field category)
   */
  async getRequiredFields(
    context: GetRequiredFieldsContext
  ): Promise<RequiredFieldsResponse> {
    try {
      const countryCode = context.country.toUpperCase();
      const currencyCode = context.currency.toUpperCase();
      const normalizedDeliveryOption = context.deliveryOption.toUpperCase();
      const isDirectToAcct = normalizedDeliveryOption === 'DIRECT_TO_ACCT';

      const { receiverBankId, payerId, options } =
        await this.fetchSelectionSource({
          countryCode,
          currencyCode,
          isDirectToAcct,
        });

      const response = await api.API_Calls.Transfast.getTransFastRequiredFields(
        {
          receiverCountryIsoCode: countryCode,
          receiverCurrencyIsoCode: currencyCode,
          deliveryOption: normalizedDeliveryOption,
          receiverBankId,
          payerId,
        } as any
      );

      if (response.withError) {
        throw new Error('TransFast API error fetching required fields');
      }

      const apiFields = Array.isArray(response)
        ? response
        : response?.body?.Transfast || response?.body || [];
      const mappedFields: BeneficiaryField[] = apiFields.map((field: any) =>
        this.mapRequiredField({ field, country: countryCode })
      );
      mappedFields.push(this.buildSelectionField(isDirectToAcct, options));

      // Sort by displayOrder
      mappedFields.sort(
        (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
      );

      return mappedFields;
    } catch (error) {
      throw error;
    }
  }

  private async fetchSelectionSource({
    countryCode,
    currencyCode,
    isDirectToAcct,
  }: {
    countryCode: string;
    currencyCode: string;
    isDirectToAcct: boolean;
  }): Promise<{
    receiverBankId: string;
    payerId: string;
    options: SelectOption[];
  }> {
    if (isDirectToAcct) {
      const payersRes = await api.API_Calls.Transfast.getTransFastPayerIds({
        countryisocode: countryCode,
        sourcecurrencyisocode: 'SAR',
        paymentmodeid: 'G',
        receivecurrencyisocode: currencyCode,
      } as any);

      if (payersRes.withError) {
        throw new Error('TransFast API error fetching payers');
      }

      const payerList =
        payersRes.body?.MasterPayerResults?.reduce((p: any[], c: any) => {
          return p.concat(c?.PayerDetailsResults || []);
        }, []) || [];

      const uniquePayersMap = new Map<string, SelectOption>();
      payerList.forEach((payer: any) => {
        const id = payer?.BranchId;
        if (!id || uniquePayersMap.has(id)) {
          return;
        }

        uniquePayersMap.set(id, {
          value: id,
          label: payer?.BranchName || id,
          ...payer,
        });
      });

      const options = Array.from(uniquePayersMap.values());
      return {
        receiverBankId: '',
        payerId: options[0]?.PayerId || '',
        options,
      };
    }

    const banksRes = await api.API_Calls.Transfast.getTransFastBanks({
      countryisocode: countryCode,
    });

    if (banksRes.withError) {
      throw new Error('TransFast API error fetching banks');
    }

    const options: SelectOption[] = (banksRes.body?.Banks || []).map(
      (bank: any) => ({
        value: bank.Id,
        label: bank.Name,
      })
    );

    return {
      receiverBankId: banksRes.body?.Banks?.[0]?.Id || '',
      payerId: '',
      options,
    };
  }

  private mapRequiredField({
    field,
    country,
  }: {
    field: any;
    country: string;
  }): BeneficiaryField {
    const rawDataType = String(
      field.fieldDataType || field.dataType || ''
    ).toUpperCase();
    const isListType = rawDataType === 'LIST';
    const hasDynamicUrl = typeof field.url === 'string' && field.url.length > 0;
    const rawEnumeratedValues = Array.isArray(field.allowableValues)
      ? field.allowableValues
      : field.enumeratedValues?.enumeratedValueInfo ||
        field.enumeratedValues ||
        [];

    const enumeratedValues =
      isListType && Array.isArray(rawEnumeratedValues)
        ? rawEnumeratedValues.map((item: any) => ({
            code: item.code || item.value,
            nameEn: item.nameEn || item.label,
            nameAr: item.nameAr,
            displayOrder: item.displayOrder,
          }))
        : [];

    const hasEnumeratedValues = enumeratedValues.length > 0;
    const shouldUseEnumerated =
      isListType && (hasEnumeratedValues || hasDynamicUrl);

    return {
      fieldName: field.fieldName || field.name || field.xmlTag,
      fieldLabel: this.extractFieldLabel(field),
      visibility: field.fieldRegion === 'MASTER' ? 'REQ' : 'OPT',
      dataType: shouldUseEnumerated ? this.mapDataType(rawDataType) : 'text',
      fieldMax: field.maxLength,
      fieldMin: field.minLength,
      enumerated: shouldUseEnumerated,
      enumeratedValues,
      validationRegEx: this.extractValidationRegex(field),
      displayOrder: field.displayOrder || 0,
      url: hasDynamicUrl ? field.url : undefined,
      isAdditionalField: true,
      exampleFormat: this.extractExampleFormatOrHint({
        field,
        mto: 'Transfast',
        country,
      }),
    };
  }

  private buildSelectionField(
    isDirectToAcct: boolean,
    options: SelectOption[]
  ): BeneficiaryField {
    return {
      dataType: 'select',
      dynamic: false,
      displayOrder: -1,
      fieldLabel: isDirectToAcct ? 'Receiver Payer' : 'Receiver Bank Code',
      fieldName: isDirectToAcct ? 'payer' : 'bankCode',
      enumerated: true,
      enumeratedValues: options,
      visibility: 'REQ',
      url: undefined,
      isAdditionalField: true,
    };
  }
}
