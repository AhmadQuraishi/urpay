/**
 * IMTOService Interface
 *
 * Interface for MTO services (API layer only).
 * Services handle API calls and return raw API responses.
 * No business logic, no transformations.
 *
 * METHOD CATEGORIES:
 * - Common Methods (required): estimatePrice, validate, execute
 * - Optional Common Methods: executeAMLCheck, checkRewardsEligibility
 * - MTO-Specific Methods: getAgentId, getMTODetails (MoneyGram only)
 */

import {IAMLResult, IMoneyGramDetailsResponse} from '../../../types';
import {IAMLCheckParams, IRewardsEligibilityParams} from './MTOBaseService';
import {GetRequiredFieldsContext, RequiredFieldsResponse} from '../../../types/RequiredFieldTypes';

/**
 * MTO Service Interface
 *
 * All MTO services must implement this interface.
 * Services are responsible for API communication only.
 *
 * IMPLEMENTATION NOTES:
 * - Common methods (estimatePrice, validate, execute) are required for all MTOs
 * - Optional methods can be implemented based on MTO capabilities
 * - MTO-specific methods are only implemented by relevant MTOs
 */

export interface IMTOService {
  // ============================================
  // COMMON METHODS (Required for all MTOs)
  // ============================================

  /**
   * Estimate price - API call only
   * Returns raw API response
   * Required for all MTOs
   */
  estimatePrice(params: any): Promise<any>;

  /**
   * Validate transfer - API call only
   * Returns raw API response
   * Required for all MTOs
   */
  validate(params: any): Promise<any>;

  /**
   * Execute transfer - API call only
   * Returns raw API response
   * Required for all MTOs
   */
  execute(params: any): Promise<any>;

  // ============================================
  // OPTIONAL COMMON METHODS
  // ============================================

  /**
   * Execute AML check - API call only
   * Returns raw API response
   * Optional: Implement if MTO supports AML checks
   */
  executeAMLCheck?(params: IAMLCheckParams): Promise<IAMLResult>;

  /**
   * Check rewards eligibility - API call only
   * Optional: Implement if MTO supports rewards/cashback
   */
  checkRewardsEligibility?(params: IRewardsEligibilityParams): Promise<boolean>;

  /**
   * Get required fields for beneficiary creation - API call only
   * Returns raw API response with beneficiary field definitions
   * Optional: Implement if MTO requires field configuration
   * 
   * @param context - Transfer context (country, currency, deliveryOption)
   * @returns Required fields organized by category
   */
  getRequiredFields?(context: GetRequiredFieldsContext): Promise<RequiredFieldsResponse>;

  // ============================================
  // MTO-SPECIFIC METHODS (MoneyGram only)
  // ============================================

  /**
   * Get agent ID - API call only
   * MoneyGram-specific: Returns default agent ID for cash pickup
   * Only implemented by MoneyGramService
   */
  getAgentId?(params: any): Promise<any>;

  /**
   * Get MTO details - API call only
   * Returns agent name and other MTO-specific details
   * Currently implemented by MoneyGramService
   * Returns: IMoneyGramDetailsResponse (with agentName property)
   *
   * Note: Generic method name allows other MTOs to implement similar functionality
   */
  getMTODetails?(params: any): Promise<IMoneyGramDetailsResponse>;
}
