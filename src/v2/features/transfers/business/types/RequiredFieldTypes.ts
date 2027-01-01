/**
 * Required Fields Types
 *
 * Type definitions for adapter and service getRequiredFields() methods.
 * Defines the context needed to determine required fields and the field structure returned.
 */

import {BeneficiaryField} from '../../api/BeneficiaryRequiredFields.types';

/**
 * Context required to determine beneficiary required fields
 * Specifies the transfer route, delivery method, and MTO details
 */
export interface GetRequiredFieldsContext {
  /** Destination country code (e.g., 'EG', 'PK', 'NG') */
  country: string;
  /** Currency code (e.g., 'EGP', 'PKR', 'NGN') */
  currency: string;
  /** Delivery option (e.g., 'CASH_PICKUP', 'BANK_ACCOUNT', 'BANK_DEPOSIT') */
  deliveryOption: string;
  /** MTO type/identifier (e.g., 'H2H', 'MoneyGram') */
  mtoType: string;
  /** Bank ID (optional, required for H2H bank deposit transfers) */
  bankId?: string;
}

/**
 * Required Field returned by getRequiredFields()
 * Extends BeneficiaryField with additional metadata
 */
export type RequiredField = BeneficiaryField;

/**
 * Response from MTO getRequiredFields()
 * Returns a flat array of required fields
 */
export type RequiredFieldsResponse = RequiredField[];
