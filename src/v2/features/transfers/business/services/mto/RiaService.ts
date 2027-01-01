/**
 * Ria Service
 *
 * API layer only - handles API calls for Ria transfers.
 * No business logic, no transformations.
 */

import api from 'urpay/api';
import {MTOBaseService} from './base/MTOBaseService';
import {
  IRiaEstimateResponse,
  IRiaValidateResponse,
  IRiaExecuteResponse,
} from '../../types';
import {GetRequiredFieldsContext, RequiredFieldsResponse} from '../../types/RequiredFieldTypes';

/**
 * Ria Service
 *
 * Handles API calls only.
 */
export class RiaService extends MTOBaseService {
  /**
   * Estimate price - API call only
   */
  async estimatePrice(params: any): Promise<IRiaEstimateResponse> {
    return this.callEstimatePriceAPI(
      async () => {
        if (!api?.API_Calls?.Ria?.estimatePrice) {
          throw new Error('Ria API not available');
        }
        return api.API_Calls.Ria.estimatePrice(params);
      },
      null,
      'Ria API not available',
    );
  }

  /**
   * Validate transfer - API call only
   */
  async validate(params: any): Promise<IRiaValidateResponse> {
    return this.callValidateAPI(
      async () => {

        if (!api?.API_Calls?.Ria?.validateRiaTransfer) {
          throw new Error('Ria API not available');
        }
        return api.API_Calls.Ria.validateRiaTransfer(params);
      },
      null,
      'Ria API not available',
    );
  }

  /**
   * Execute transfer - API call only
   */
  async execute(params: any): Promise<IRiaExecuteResponse> {
    return this.callExecuteAPI(
      async () => {

        if (!api?.API_Calls?.Ria?.executeRiaTransfer) {
          throw new Error('Ria API not available');
        }
        return api.API_Calls.Ria.executeRiaTransfer(params);
      },
      null,
      'Ria API not available',
    );
  }

  /**
   * Get required fields for Ria transfers
   * Maps response to BeneficiaryField structure (same as Firestore) for form rendering
   */
  async getRequiredFields(context: GetRequiredFieldsContext): Promise<RequiredFieldsResponse> {
    try {
      throw new Error('Ria required fields API not available');
    } catch (error) {
      console.warn('[RiaService] Error fetching required fields:', error);
      throw error;
    }
  }
}

