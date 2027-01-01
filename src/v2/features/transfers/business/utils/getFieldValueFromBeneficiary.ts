/**
 * Reads a field value from an existing beneficiary object.
 *
 * Search order:
 *   1. Top-level property on beneficiary (when enabled)
 *   2. Direct property on the MTO sub-object (resolved via mtoId or field.mtoKey)
 *   3. Nested objects/arrays within the MTO sub-object (e.g. dynamicFields)
 *
 * @param beneficiary - The beneficiary data object
 * @param field       - The field descriptor (must have fieldName, optionally mtoKey)
 * @param mtoId       - Optional MTO id override (takes priority over field.mtoKey)
 * @param options     - Lookup controls. Set includeTopLevel=false for MTO-only fields.
 * @returns The field value, or undefined if not found
 */

import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';

const MTO_KEY_MAP: Record<string, string> = {
  TRANSFAST: 'transfast',
  H2H: 'hostToHost',
  MONEYGRAM: 'moneyGram',
  WU: 'westernUnion',
};

function hasFieldValue(value: unknown): boolean {
  return value !== undefined && value !== null && value !== '';
}

export function getFieldValueFromBeneficiary(
  beneficiary: Record<string, any> | undefined,
  field: BeneficiaryField,
  mtoId?: string,
  fieldNameAliases?: Record<string, string[]>,
  nestedFieldAliases?: Record<string, { parent: string; key: string }>,
  options?: {
    includeTopLevel?: boolean;
  },
): unknown {
  if (!beneficiary) return undefined;

  // Variant fields (e.g. beneficiaryWalletNumberMFloos) are stored under their shared creationFieldName.
  const fieldName = field.creationFieldName || field.fieldName;
  const includeTopLevel = options?.includeTopLevel ?? true;

  // 1. Check top-level
  if (includeTopLevel) {
    const topLevel = beneficiary[fieldName];
    if (hasFieldValue(topLevel)) {
      return topLevel;
    }
  }

  // 2. Check nested MTO sub-object
  const mtoKey = mtoId || field.mtoKey;
  if (!mtoKey) return undefined;

  const beneficiaryKey = MTO_KEY_MAP[mtoKey.toUpperCase()] || mtoKey;
  // Check both top-level and under moneyTransferOperators
  const mtoObj = beneficiary[beneficiaryKey]
    || (beneficiary.moneyTransferOperators as Record<string, unknown>)?.[beneficiaryKey];
  if (!mtoObj || typeof mtoObj !== 'object' || Array.isArray(mtoObj)) {
    return undefined;
  }

  // 2a. Direct property on MTO object
  const direct = (mtoObj as Record<string, unknown>)[fieldName];
  if (hasFieldValue(direct)) {
    return direct;
  }

  // 2b. Check flat field name aliases (adapter-specific, e.g. payer → payerId)
  const flatAliases = fieldNameAliases?.[fieldName];
  if (flatAliases) {
    for (const alias of flatAliases) {
      const aliasValue = (mtoObj as Record<string, unknown>)[alias];
      if (hasFieldValue(aliasValue)) {
        return aliasValue;
      }
    }
  }

  // 2c. Check nested alias (e.g. beneficiaryWalletOperator → wallet.walletOperator)
  const alias = nestedFieldAliases?.[fieldName];
  if (alias) {
    const parentObj = (mtoObj as Record<string, unknown>)[alias.parent];
    if (parentObj && typeof parentObj === 'object') {
      const aliasValue = (parentObj as Record<string, unknown>)[alias.key];
      if (hasFieldValue(aliasValue)) {
        return aliasValue;
      }
    }
  }

  // 2d. Search inside nested objects/arrays (e.g. dynamicFields)
  for (const value of Object.values(mtoObj as Record<string, unknown>)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item && typeof item === 'object') {
          const nested = (item as Record<string, unknown>)[fieldName];
          if (hasFieldValue(nested)) {
            return nested;
          }
        }
      }
    } else if (value && typeof value === 'object') {
      const nested = (value as Record<string, unknown>)[fieldName];
      if (hasFieldValue(nested)) {
        return nested;
      }
    }
  }

  return undefined;
}
