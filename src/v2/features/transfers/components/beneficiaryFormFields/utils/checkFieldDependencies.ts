/**
 * Field dependencies and bank cascade params.
 * Each function has a "Used:" tag: BankFieldItem | RegularFieldItem
 */

import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import type {CheckDependenciesParams} from '../types';
import {
  BANK_FIELD_KEYWORDS,
  URL_CONTEXT_VARIABLES,
  PARAM_CONTEXT_VARIABLES,
  PARAMETERS_WITH_DEFAULTS,
} from '../constants';

/**
 * Extracts form-field dependencies from URL placeholders.
 * Used: BankFieldItem, RegularFieldItem
 */
export function extractDependenciesFromUrl(url: string): string[] {
  const dependencies: string[] = [];
  const matches = url.match(/\{\{(\w+)\}\}/g);

  if (matches) {
    matches.forEach((match) => {
      const fieldName = match.replace(/\{\{|\}\}/g, '');
      if (!URL_CONTEXT_VARIABLES.includes(fieldName)) {
        dependencies.push(fieldName);
      }
    });
  }

  return dependencies;
}

/**
 * Extracts form-field dependencies from parameters.required.
 * Used: BankFieldItem, RegularFieldItem
 */
export function extractDependenciesFromParameters(parameters: {
  required?: string[];
  optional?: string[];
}): string[] {
  if (!parameters || typeof parameters !== 'object') return [];
  const required = parameters?.required;
  if (!required?.length) return [];
  return required
    .map((p) => p.trim())
    .filter(
      (p) =>
        !PARAM_CONTEXT_VARIABLES.includes(p) && !(p in PARAMETERS_WITH_DEFAULTS)
    );
}

/**
 * Checks if all dependencies are met (enable/disable dropdowns).
 * Used: BankFieldItem, RegularFieldItem
 */
export function checkFieldDependencies({
  field,
  formValues,
  context,
}: CheckDependenciesParams): boolean {
  if (!field.url) return true;

  const urlDependencies = extractDependenciesFromUrl(field.url);
  const paramDependencies = field.parameters
    ? extractDependenciesFromParameters(field.parameters)
    : [];

  const allDependencies = [
    ...new Set([...urlDependencies, ...paramDependencies]),
  ];

  if (allDependencies.length === 0) return true;

  return allDependencies.every((dep) => {
    const value = formValues[dep] || context[dep];
    return value !== undefined && value !== null && value !== '';
  });
}

/**
 * Helper for buildBankCascadeParams.
 * Used: BankFieldItem
 *
 * BANK_FIELD_KEYWORDS is a Record, and we match on its values (actual field names).
 */
function getFieldType(fieldName: string): string | null {
  const name = fieldName.toLowerCase();
  const keywords = Object.values(BANK_FIELD_KEYWORDS) as string[];
  for (const keyword of keywords) {
    if (name.includes(keyword.toLowerCase())) return keyword;
  }
  return null;
}

/**
 * Maps form values to API params (bankId, cityId, branchId) for cascade API calls.
 * Used: BankFieldItem
 */
export function buildBankCascadeParams(
  fieldIndex: number,
  allFields: BeneficiaryField[],
  formValues: Record<string, any>
): Record<string, any> {
  const params: Record<string, any> = {};

  for (let i = 0; i < fieldIndex && i < allFields.length; i += 1) {
    const prevField = allFields[i];
    const prevValue = formValues?.[prevField?.fieldName];
    if (!prevValue || String(prevValue).trim() === '') continue;

    const fieldType = getFieldType(prevField?.fieldName || '');

    if (fieldType === BANK_FIELD_KEYWORDS.bankId) params.bankId = prevValue;
    if (fieldType === BANK_FIELD_KEYWORDS.districtCode)
      params.districtCode = prevValue;
    if (fieldType === BANK_FIELD_KEYWORDS.branchCode)
      params.branchId = prevValue;
  }

  return params;
}
