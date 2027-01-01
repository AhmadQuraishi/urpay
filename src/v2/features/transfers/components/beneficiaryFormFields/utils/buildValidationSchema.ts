/**
 * Build Yup validation schema from API beneficiary fields
 *
 * Dynamically creates a Yup validation schema based on field configurations:
 * - Required validation based on visibility (REQ)
 * - Type validation (STRING, NUMBER)
 * - Regex pattern validation
 * - Min/max length validation
 *
 * Uses beneficiaries.creation.form.{fieldName}.required and .invalid for messages.
 */

import * as Yup from 'yup';
import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import {
  getActiveDependentFieldNames,
  getTranslationField,
  isDateField,
  parseMaxDate,
} from 'src/v2/features/transfers/components/beneficiaryFormFields/utils';
import API from 'urpay/api';

type TranslateFn = (key: string, options?: {defaultValue?: string}) => string;

const normalizeFieldSize = (value: number | string | undefined): number | undefined => {
  if (value === undefined || value === null || value === '') return undefined;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

/**
 * Build Yup validation schema from beneficiary fields
 *
 * @param fields - Array of BeneficiaryField configurations from API
 * @param t - Translation function for validation messages
 * @returns Yup schema object for Formik validation
 */
export function buildValidationSchema(
  fields: BeneficiaryField[],
  t: TranslateFn
): Yup.AnyObjectSchema {
  const schemaShape: Record<string, Yup.AnySchema> = {};
  const dependencySourcesByField = new Map<string, BeneficiaryField[]>();

  fields.forEach((sourceField) => {
    sourceField.dependentFields?.forEach((dependency) => {
      dependency.fields?.forEach((dependentFieldName) => {
        const sources = dependencySourcesByField.get(dependentFieldName) ?? [];
        if (!sources.includes(sourceField)) sources.push(sourceField);
        dependencySourcesByField.set(dependentFieldName, sources);
      });
    });
  });

  fields.forEach((field) => {
    if (!field.fieldName) return;

    const isBaseRequired =
      field.visibility === API.CONSTANTS.MONEYGRAM_FIELDS_VISIBILITY.REQUIRED ||
      !field.visibility;
    const isDynamicallyRequired =
      ['HD', 'HIDDEN'].includes(field.visibility?.toUpperCase() ?? '') &&
      dependencySourcesByField.has(field.fieldName);

    const fieldTranslations = getTranslationField(field, t);

    let fieldSchema: Yup.StringSchema | Yup.NumberSchema = Yup.string();

    // Handle number type (case-insensitive)
    const dataType = field.dataType?.toUpperCase();

    if (dataType === 'NUMBER') {
      fieldSchema = Yup.number().typeError(fieldTranslations.invalid);
    }

    // Hidden dependent fields become required only while their source condition is active.
    if (isDynamicallyRequired) {
      const dependencySources = dependencySourcesByField.get(field.fieldName)!;
      fieldSchema = fieldSchema.when(
        dependencySources.map((sourceField) => sourceField.fieldName),
        (sourceValues, schema) => {
          const values = dependencySources.reduce<Record<string, any>>(
            (currentValues, sourceField, index) => {
              currentValues[sourceField.fieldName] = sourceValues[index];
              return currentValues;
            },
            {}
          );
          const isActive = getActiveDependentFieldNames(
            dependencySources,
            values
          ).has(field.fieldName);

          return isActive
            ? schema.required(fieldTranslations.required)
            : schema.optional();
        }
      );
    } else if (isBaseRequired) {
      fieldSchema = fieldSchema.required(fieldTranslations.required);
    } else {
      fieldSchema = fieldSchema.optional();
    }

    // Apply regex validation if provided (only for string fields)
    if (field.validationRegEx && dataType !== 'NUMBER') {
      try {
        const regex = new RegExp(field.validationRegEx);
        fieldSchema = (fieldSchema as Yup.StringSchema).matches(
          regex,
          fieldTranslations.invalid
        );
      } catch (e) {
        console.warn(
          `Invalid regex for field ${field.fieldName}:`,
          field.validationRegEx
        );
      }
    }

    const maxDate = isDateField(field.dataType)
      ? parseMaxDate(field.maxDate)
      : undefined;
    if (maxDate) {
      fieldSchema = (fieldSchema as Yup.StringSchema).test(
        'max-date',
        fieldTranslations.invalid,
        (value) => {
          if (!value) return true;
          const v = new Date(value);
          return !Number.isNaN(v.getTime()) && v <= maxDate;
        }
      );
    }

    const fieldMin = normalizeFieldSize(field.fieldMin);
    const fieldMax = normalizeFieldSize(field.fieldMax);

    // Apply min/max validation for string length or numeric value depending on the field type.
    if (dataType === 'NUMBER') {
      if (fieldMin != null) {
        fieldSchema = (fieldSchema as Yup.NumberSchema).min(
          fieldMin,
          fieldTranslations.invalid
        );
      }
      if (fieldMax != null) {
        fieldSchema = (fieldSchema as Yup.NumberSchema).max(
          fieldMax,
          fieldTranslations.invalid
        );
      }
    } else if (dataType === 'STRING' || !dataType) {
      if (fieldMin != null) {
        fieldSchema = (fieldSchema as Yup.StringSchema).min(
          fieldMin,
          fieldTranslations.invalid
        );
      }
      if (fieldMax != null) {
        fieldSchema = (fieldSchema as Yup.StringSchema).max(
          fieldMax,
          fieldTranslations.invalid
        );
      }
    }

    schemaShape[field.fieldName] = fieldSchema;
  });

  return Yup.object().shape(schemaShape);
}
