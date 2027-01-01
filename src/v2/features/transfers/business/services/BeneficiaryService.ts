/**
 * Beneficiary Service
 *
 * Handles all beneficiary-related operations for transfers v2.
 * Thin wrapper around Beneficiaries API.
 */

import {getBeneficiariesAPI} from '../../api';
import {IBeneficiaryDetailsResponse} from '../types';
import type {
  GetBeneficiariesReqType,
  CreateBeneficiaryReqType,
  DeleteBeneficiaryReqType,
  EditBeneficiaryDetailsReqType,
} from '../../api/Beneficiaries.types';

export class BeneficiaryService {
  /**
   * Get beneficiary details
   */

  async getBeneficiaryDetails(
    beneficiaryId: string,
    invalidateCache?: boolean
  ): Promise<IBeneficiaryDetailsResponse> {
    const api = getBeneficiariesAPI();
    return api.getBeneficiaryDetails({
      beneficiaryId,
      invalidateCache,
    });
  }

  /**
   * List beneficiaries (used by transfers screens and hooks).
   */
  async getBeneficiaries(
    params: GetBeneficiariesReqType,
    invalidateCache = false
  ): Promise<any> {
    const api = getBeneficiariesAPI();
    return api.getBeneficiaries(params, invalidateCache);
  }

  /**
   * Validate international beneficiary (before creation).
   */
  async validateInternationalBeneficiary(payload: any): Promise<any> {
    const api = getBeneficiariesAPI();
    return api.validateInternationalBeneficiary(payload as any);
  }

  /**
   * Create beneficiary (local or international).
   */
  async createBeneficiary(payload: any): Promise<any> {
    const api = getBeneficiariesAPI();
    return api.createBeneficiary(
      payload as CreateBeneficiaryReqType
    );
  }

  /**
   * Edit beneficiary details.
   */
  async editBeneficiaryDetails(
    payload: EditBeneficiaryDetailsReqType
  ): Promise<any> {
    const api = getBeneficiariesAPI();
    return api.editBeneficiaryDetails(payload);
  }

  /**
   * Delete beneficiary.
   */
  async deleteBeneficiary(req: DeleteBeneficiaryReqType): Promise<any> {
    const api = getBeneficiariesAPI();
    return api.deleteBeneficiary(req);
  }

  /**
   * Get frequent beneficiaries (for dashboard widget).
   */
  async getFrequentBeneficiaries(): Promise<any> {
    const api = getBeneficiariesAPI();
    return api.getFrequentBeneficiaries();
  }
}
