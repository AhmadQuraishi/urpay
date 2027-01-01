/**
 * MoneyGram Service
 *
 * API layer only - handles API calls for MoneyGram transfers.
 * No business logic, no transformations.
 */

import api from 'urpay/api';
import { MTOBaseService } from './base/MTOBaseService';
import { IMTOService } from './base/IMTOService';
import {
  GetRequiredFieldsContext,
  RequiredFieldsResponse,
} from '../../types/RequiredFieldTypes';
import type { BeneficiaryField } from '../../../api/BeneficiaryRequiredFields.types';

/**
 * MoneyGram Service
 *
 * Handles API calls only.
 */
export class MoneyGramService extends MTOBaseService {
  /**
   * Estimate price - API call only
   */
  async estimatePrice(params: any): Promise<any> {
    return this.callEstimatePriceAPI(
      async () => {
        if (!api?.API_Calls?.MoneyGram?.estimatePriceV2) {
          throw new Error('MoneyGram API not available');
        }
        return api.API_Calls.MoneyGram.estimatePriceV2(params);
      },
      null,
      'MoneyGram API not available',
      true // MoneyGram throws error on failure
    );
  }

  /**
   * Validate transfer - API call only
   */
  async validate(params: any): Promise<any> {
    return this.callValidateAPI(
      async () => {
        if (!api?.API_Calls?.MoneyGram?.validateMoneyGramTransfer) {
          throw new Error('MoneyGram API not available');
        }
        return api.API_Calls.MoneyGram.validateMoneyGramTransfer(params);
      },
      null,
      'MoneyGram API not available'
    );
  }

  /**
   * Execute transfer - API call only
   */
  async execute(params: any): Promise<any> {
    return this.callExecuteAPI(
      async () => {
        if (!api?.API_Calls?.MoneyGram?.executeMoneyGramTransfer) {
          throw new Error('MoneyGram API not available');
        }
        return api.API_Calls.MoneyGram.executeMoneyGramTransfer(params);
      },
      null,
      'MoneyGram API not available'
    );
  }

  /**
   * Get agent ID - API call only
   */
  async getAgentId(params: any): Promise<any> {
    return this.callGetAPI(
      async () => {
        if (!api?.API_Calls?.MoneyGram?.getMoneyGramAgentId) {
          throw new Error('MoneyGram API not available');
        }
        return api.API_Calls.MoneyGram.getMoneyGramAgentId(params);
      },
      null,
      'MoneyGram API not available'
    );
  }

  /**
   * Get MTO details - API call only
   * MoneyGram implementation: Returns agent name and other details
   */
  async getMTODetails(params: any): Promise<any> {
    return this.callExecuteAPI(
      async () => {
        if (!api?.API_Calls?.MoneyGram?.getMoneygramDetails) {
          throw new Error('MoneyGram API not available');
        }
        return api.API_Calls.MoneyGram.getMoneygramDetails(params);
      },
      null,
      'MoneyGram API not available'
    );
  }

  /**
   * Get MoneyGram required fields for beneficiary creation
   * MoneyGram always requires an agent ID, so we fetch it first, then call the API
   *
   * Maps MoneyGram response to BeneficiaryField structure (same as Firestore)
   * so form renderer can use it consistently
   */
  async getRequiredFields(
    context: GetRequiredFieldsContext
  ): Promise<RequiredFieldsResponse> {
    try {
      // Step 1: Fetch agent ID candidates (required for MoneyGram)
      const agentIdResponse = await api.API_Calls.MoneyGram.getMoneyGramAgentId(
        {
          countryIso3Code: context.country.toUpperCase(),
          currencyIso3Code: context.currency.toUpperCase(),
          deliveryOptionCode: context.deliveryOption.toUpperCase(),
        }
      );

      // Build ordered list of candidate agent IDs: defaultAgentId first, then agents array
      // Note: getAgentIdRes mapping transforms receiveAgents → agents with { label, value }
      const candidateIds: string[] = [];
      const defaultId = agentIdResponse?.body?.defaultAgentId;
      if (defaultId) {
        candidateIds.push(defaultId);
      }
      const agents = agentIdResponse?.body?.agents;
      if (Array.isArray(agents)) {
        for (const agent of agents) {
          if (agent?.value && !candidateIds.includes(agent.value)) {
            candidateIds.push(agent.value);
          }
        }
      }

      if (candidateIds.length === 0) {
        throw new Error('No agent ID found in MoneyGram response');
      }

      console.debug('[MoneyGramService] Agent ID candidates:', candidateIds);

      // Step 2: Try each candidate agent ID until dynamic fields call succeeds
      let agentId: string | undefined;
      let apiFields: any[] = [];
      let lastError: any;

      for (const candidateId of candidateIds) {
        try {
          const response =
            await api.API_Calls.MoneyGram.getMoneyGramBeneficiaryDynamicFields({
              receiveCountry: context.country.toUpperCase(),
              receiveCurrency: context.currency.toUpperCase(),
              deliveryOption: context.deliveryOption.toUpperCase(),
              receiveAgentID: candidateId,
            });

          apiFields = Array.isArray(response?.body) ? response.body : [];
          agentId = candidateId;
          console.debug(
            '[MoneyGramService] Successfully fetched fields with agent ID:',
            agentId
          );
          break; // Success — stop trying
        } catch (error: any) {
          console.warn(
            '[MoneyGramService] Failed with agent ID:',
            candidateId,
            error?.message || error
          );
          lastError = error;
        }
      }

      if (!agentId) {
        throw (
          lastError ||
          new Error('All agent IDs failed for MoneyGram required fields')
        );
      }

      // Map MoneyGram fields to BeneficiaryField structure (same as Firestore)
      const mappedFields: BeneficiaryField[] = apiFields.map((field: any) => ({
        fieldName: field.xmlTag || field.fieldName || field.name, // MoneyGram: xmlTag → fieldName (for form binding)
        fieldLabel: this.extractFieldLabel(field) || '',
        visibility: this.mapVisibility(field.visibility), // REQ or OPT (defaults to REQ when absent)
        dataType: field.dataType,
        fieldMax: field.fieldMax,
        fieldMin: field.fieldMin,
        enumerated: field.enumerated,
        enumeratedValues: field.enumeratedValues?.enumeratedValueInfo || [],
        validationRegEx: this.extractValidationRegex(field),
        displayOrder: field.displayOrder,
        dynamic: field.dynamic,
        defaultValue: field.defaultValue,
        fieldCategory: field.fieldCategory,
        exampleFormat: this.extractExampleFormatOrHint({
          field,
          mto: 'MoneyGram',
          country: context.country.toUpperCase(),
        }),
        isAdditionalField: true, // Mark as from MTO API
      }));

      // Sort fields by displayOrder
      mappedFields.sort(
        (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
      );

      // Add agentId as a hidden field
      mappedFields.unshift({
        fieldName: 'agentId',
        fieldLabel: 'Agent ID',
        visibility: 'HD', // Hidden from screen render
        dataType: 'string',
        fieldMax: undefined,
        fieldMin: undefined,
        enumerated: false,
        enumeratedValues: [],
        validationRegEx: '',
        displayOrder: 0,
        dynamic: false,
        exampleFormat: '',
        defaultValue: agentId,
        fieldCategory: '',
        isAdditionalField: true,
      });

      return mappedFields;
    } catch (error) {
      console.error(
        '[MoneyGramService] Error fetching required fields:',
        error
      );
      throw error;
    }
  }
}
