/**
 * Build payload directly from BeneficiaryField[] (without FormConfig).
 *
 * Payload structure:
 * - Common fields → beneficiary object (with _option keys)
 * - Additional fields → moneyTransferOperators[mtoKey]
 */

import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import {IBeneficiaryDetails} from '../services/types';

function normalizeBeneficiaryFieldValue(
  field: BeneficiaryField,
  value: unknown,
): unknown {
  if (field.dataType === 'boolean') {
    if (typeof value === 'object' && value !== null) {
      const option = value as {value?: unknown; label?: unknown};
      return {
        value: Boolean(option.value),
        label: option.label,
      };
    }

    return Boolean(value);
  }

  return value;
}

function hasFieldValue(value: unknown): boolean {
  return value !== undefined && value !== null && value !== '';
}

/**
 * Builds an IBeneficiaryDetails payload from form values + field definitions.
 * Shared between CREATE and UPDATE flows.
 *
 * @param values - Form values keyed by field name
 * @param commonFields - Fields that belong on the beneficiary object
 * @param additionalFields - Fields grouped by MTO key
 * @param baseBeneficiary - Base properties for the beneficiary object
 *   (e.g. isLocal, countryCode, receiverCurrency, deliveryOption)
 * @returns Payload with beneficiary and moneyTransferOperators objects
 */
export function buildBeneficiaryPayload(
  values: Record<string, any>,
  commonFields: BeneficiaryField[],
  additionalFields: {[key: string]: BeneficiaryField[]},
  baseBeneficiary: Record<string, any>,
): IBeneficiaryDetails {
  const payload: IBeneficiaryDetails = {
    beneficiary: {...baseBeneficiary},
    moneyTransferOperators: {},
  };

  // Populate common fields into beneficiary
  commonFields.forEach(field => {
    const value = values[field.fieldName];
    if (!hasFieldValue(value)) {
      return;
    }

    const payloadKey = field.creationFieldName || field.fieldName;
    payload.beneficiary![payloadKey] = normalizeBeneficiaryFieldValue(field, value);

    const optionValue = values[`${field.fieldName}_option`];
    if (hasFieldValue(optionValue)) {
      payload.beneficiary![`${payloadKey}_option`] = normalizeBeneficiaryFieldValue(field, optionValue);
    }
  });

  // Populate additional fields into moneyTransferOperators
  Object.entries(additionalFields).forEach(([mto, fields]) => {
    fields.forEach(field => {
      const value = values[field.fieldName];
      if (!hasFieldValue(value)) {
        return;
      }

      if (!payload.moneyTransferOperators![mto]) {
        payload.moneyTransferOperators![mto] = {};
      }
      // Variant fields (e.g. per wallet operator) are submitted under their shared creationFieldName.
      const payloadKey = field.creationFieldName || field.fieldName;
      payload.moneyTransferOperators![mto][payloadKey] =
        normalizeBeneficiaryFieldValue(field, value);

      const optionValue = values[`${field.fieldName}_option`];
      if (hasFieldValue(optionValue)) {
        payload.moneyTransferOperators![mto][`${payloadKey}_option`] =
          normalizeBeneficiaryFieldValue(field, optionValue);
      }

      if (field.dynamic) {
        payload.moneyTransferOperators![mto][`${payloadKey}_dynamic`] = true;
      }
    });
  });

  return payload;
}
