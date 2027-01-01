/**
 * Transfers Feature API
 *
 * Main barrel export for all transfer-related API functions.
 */

import Beneficiaries from './Beneficiaries';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import api from 'urpay/api';

// Beneficiaries API (v2 copy) – use this in transfers folder instead of API.API_Calls.Beneficiaries
// Note: cast callAPI to CallAPITypes to satisfy TS, implementation is identical.
export const getBeneficiariesAPI = () => {

  return new Beneficiaries(
    api.validateResponse.bind(api),
    api.callAPI.bind(api) as any,
    api.CONSTANTS as unknown as APIConstantsInterface
  );
};

// Lazy MTO API getter - returns original API's Beneficiaries instance
// (getSupportedMTOs and other MTO methods are in src/api/beneficiaries.js, not v2 copy)
export const getMTOAPI = () => {
  return api.API_Calls.Beneficiaries;
};

// Export types
export type {
  GetBeneficiaryFieldsRequest,
  GetBeneficiaryFieldsResponse,
  BeneficiaryField,
} from './BeneficiaryRequiredFields.types';
export type * from './Beneficiaries.types';
