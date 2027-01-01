/**
 * Utils for beneficiary field components
 */

import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import API from 'urpay/api';
import i18n from 'i18next';
import {BANK_FIELD_KEYWORDS} from '../constants';

type TranslateFn = (key: string, options?: {defaultValue?: string}) => string;

export interface FieldTranslations {
  required: string;
  invalid: string;
  label: string;
  placeHolder: string;
}

/** Returns dependent field names activated by the current source-field values. */
export function getActiveDependentFieldNames(
  fields: BeneficiaryField[],
  values: Record<string, any>
): Set<string> {
  const activeNames = new Set<string>();
  fields.forEach((sourceField) => {
    if (!sourceField.dependentFields?.length) return;
    const selectedValue = values?.[sourceField.fieldName];
    if (selectedValue === undefined || selectedValue === null || selectedValue === '') return;

    const selectedLabel = (sourceField.enumeratedValues as any[])?.find(
      (option) => option?.value === selectedValue || option?.code === selectedValue
    )?.label;
    sourceField.dependentFields.forEach((entry) => {
      if (
        entry.values?.some(
          (value) => value === selectedValue || value === selectedLabel
        )
      ) {
        entry.fields?.forEach((name) => activeNames.add(name));
      }
    });
  });
  return activeNames;
}

/**
 * Extracts localized input hint from field.exampleFormat.
 * - Only supports object formats: { hintEn: string, hintAr: string }
 * - Uses i18n language (e.g. 'ar', 'en'), falls back to hintEn
 * - If exampleFormat is not an object, returns undefined
 */
export function getInputHintKey(
  exampleFormat: unknown
): string | undefined {
  if (!exampleFormat || typeof exampleFormat !== 'object') return undefined;

  const format = exampleFormat as any;
  const lang = (i18n.language ?? 'en').toLowerCase();

  const value =
    (lang.startsWith('ar') ? format.hintAr : undefined) ?? format.hintEn;

  if (!value) return undefined;
  const trimmed = String(value).trim();
  return trimmed.length ? trimmed : undefined;
}

/**
 * Returns translation object for a field. Use: fieldTranslations.label, .required, .invalid, .placeHolder
 * Handles empty, undefined, or unexpected fieldName values.
 */
export const getTranslationField = (
  field: BeneficiaryField | undefined | null,
  t: TranslateFn
): FieldTranslations => {
  const safeFieldName = field?.fieldLabel ?? '';
  const normalizedFieldName = safeFieldName.replace(/\s+/g, '');

  return {
    label: t(`beneficiaries.creation.form.${normalizedFieldName}.label`, {
      defaultValue: field?.fieldLabel || safeFieldName,
    }),
    placeHolder: t(
      `beneficiaries.creation.form.${normalizedFieldName}.placeHolder`
    ),
    required: t(`beneficiaries.creation.form.${normalizedFieldName}.required`),
    invalid: t(`beneficiaries.creation.form.${normalizedFieldName}.invalid`),
  };
};

export function isBankField(field: BeneficiaryField): boolean {
  if (!field?.fieldName) return false;

  // Static bank dropdowns (enumerated values + no URL) should render as regular fields,
  // not as bank-cascade fields.
  const hasStaticEnumeratedValues =
    Array.isArray(field?.enumeratedValues) && field.enumeratedValues.length > 0;
  if (!field?.url && !hasStaticEnumeratedValues) {
    return false;
  }

  const name = field.fieldName.toLowerCase();
  const keywords = Object.values(BANK_FIELD_KEYWORDS);
  return keywords.some((keyword) =>
    name.includes(keyword.toLowerCase())
  );
}

export function areAllBankFieldsFilled(
  values: Record<string, any>
): boolean {
  const bankFieldNames = Object.values(BANK_FIELD_KEYWORDS);
  return bankFieldNames.every((name) => {
    const value = values?.[name];
    if (value === undefined || value === null) return false;
    if (typeof value === 'string' && value.trim() === '') return false;
    return true;
  });
}

export const getValueFromSelected = (selected: string | any): string =>
  typeof selected === 'string' ? selected : selected?.value || selected || '';

export const getFieldLabel = (
  field: BeneficiaryField,
  fieldName: string,
  t?: TranslateFn
): string => {
  const required =
    field.visibility === API.CONSTANTS.MONEYGRAM_FIELDS_VISIBILITY.REQUIRED
      ? '*'
      : '';
  const fieldTranslations = t ? getTranslationField(field, t) : null;
  const baseLabel = fieldTranslations
    ? fieldTranslations.label
    : field.fieldLabel || fieldName;

  return baseLabel + required;
};

export const getFieldPlaceholder = (
  field: BeneficiaryField,
  fieldName: string,
  t?: TranslateFn
): string => {
  if (t) {
    return getTranslationField(field, t).placeHolder;
  }
  return field.fieldLabel || fieldName;
};

export function getKeyboardType(
  dataType: string
): 'default' | 'numeric' | 'email-address' | 'phone-pad' {
  switch (dataType?.toUpperCase()) {
    case 'NUMBER':
      return 'numeric';
    case 'EMAIL':
      return 'email-address';
    case 'PHONE':
      return 'phone-pad';
    default:
      return 'default';
  }
}

export function isDateField(dataType?: string): boolean {
  return dataType?.toLowerCase() === 'date';
}

export function parseMaxDate(maxDate?: string): Date | undefined {
  if (!maxDate) return undefined;
  const rel = /^-(\d+)([ymd])$/i.exec(maxDate.trim());
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  if (rel) {
    const n = Number(rel[1]);
    const unit = rel[2].toLowerCase();
    if (unit === 'y') d.setFullYear(d.getFullYear() - n);
    else if (unit === 'm') d.setMonth(d.getMonth() - n);
    else d.setDate(d.getDate() - n);
    return d;
  }
  const abs = new Date(maxDate);
  return Number.isNaN(abs.getTime()) ? undefined : abs;
}

const DATE_FORMATS = [
  {format: 'YYYY-MM-DD', sample: '2026-06-30'},
  {format: 'YYYY/MM/DD', sample: '2026/06/30'},
  {format: 'YYYY-DD-MM', sample: '2026-30-06'},
  {format: 'YYYY/DD/MM', sample: '2026/30/06'},
  {format: 'DD-MM-YYYY', sample: '30-06-2026'},
  {format: 'DD/MM/YYYY', sample: '30/06/2026'},
  {format: 'MM-DD-YYYY', sample: '06-30-2026'},
  {format: 'MM/DD/YYYY', sample: '06/30/2026'},
];

export function getDateFormatFromField(field: {
  validationRegEx?: string;
  exampleFormat?: string;
}): string {
  const sample = field.exampleFormat || '';
  if (sample) {
    try {
      const regex = field.validationRegEx
        ? new RegExp(field.validationRegEx)
        : null;
      const matched = DATE_FORMATS.find(({sample: s}) =>
        regex ? regex.test(s) : false,
      );
      if (matched) return matched.format;
    } catch {
      // invalid regex, fall through
    }
  }
  // Default to YYYY-MM-DD (ISO)
  return 'YYYY-MM-DD';
}
