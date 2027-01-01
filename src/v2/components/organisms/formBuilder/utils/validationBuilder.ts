import * as Yup from 'yup';
import { FieldDependency, FormField, ValidationRule } from '../types';
import { FIELD_TYPES, OPERATORS, VALIDATION_TYPES } from '../constants';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import { t } from 'i18next';

export class ValidationSchemaBuilder {
  /**
   * Resolve validation message from LabelTranslationType to string
   * Handles both string messages and translation key objects
   */
  private static resolveMessage(
    message?: LabelTranslationType
  ): string | undefined {
    if (!message) return undefined;


    // If it's already a string, return it
    if (typeof message === 'string') return message;

    // If it's an object with a key property
    if (typeof message === 'object' && message !== null) {
      // Handle both {key: "..."} and direct key access
      const key = (message as any).key;
      if (key && typeof key === 'string') {
        // Check if key looks like a translation key (contains namespace separator)
        // Translation keys typically have format like "namespace.key" or "NamespaceKey"
        const looksLikeTranslationKey =
          key.includes('.') ||
          (key.includes('_') && key.split('_').length > 1) ||
          /^[A-Z][a-zA-Z]*\.[a-zA-Z]/.test(key);

        if (looksLikeTranslationKey) {
          // Try to translate it
          try {
            const translated = t(key, (message as any).interpolationMap || {});
            // Convert to string and check if translation returns the key itself (no translation found)
            const translatedStr = String(translated);
            return translatedStr === key ? key : translatedStr;
          } catch {
            return key;
          }
        } else {
          // It's a literal string message, use it directly
          return key;
        }
      }
    }

    return undefined;
  }
  private static applyRequiredValidation(
    schema: Yup.Schema<any>,
    field: FormField
  ): Yup.Schema<any> {
    if (field.type === FIELD_TYPES.SWITCH) {
      // Handle both single and multiple switch cases
      if (field.options && field.options.length === 1) {
        // Single switch: require true value
        const customMessage = this.getCustomRequiredMessage(field);
        return schema.test(
          'switch-true',
          customMessage,
          (value) => value != null && value != undefined && value != ''
        );
      } else {
        // Multiple switches: require at least one to be true
        const customMessage = this.getCustomRequiredMessage(field);
        return schema.test('at-least-one-true', customMessage, (arr) =>
          arr?.some((val) => val != null && val != undefined && val != '')
        );
      }
    } else if (field.type === FIELD_TYPES.CHECKBOX) {
      // Multiple selection: require at least one selection
      const customMessage = this.getCustomRequiredMessage(field);
      return schema.test('checkbox-required', customMessage, (value) => {
        // Check if value is an array and has at least one selected item
        return (
          (Array.isArray(value) && value.length > 0) ||
          (value != null && value != undefined && value != '')
        );
      });
    } else if (field.type === FIELD_TYPES.MULTI_SELECT) {
      // Handle multi-select fields - require at least one selection
      const customMessage = this.getCustomRequiredMessage(field);
      return schema.test('multi-select-required', customMessage, (value) => {
        // Check if value is an array and has at least one selected item
        return Array.isArray(value) && value.length > 0;
      });
    } else if (field.type === FIELD_TYPES.CHIPS) {
      // Handle chips fields - require at least one selection
      const customMessage = this.getCustomRequiredMessage(field);
      return schema.test('chips-required', customMessage, (value) => {
        // Check if value is an array and has at least one selected item
        if (!Array.isArray(value)) {
          return value != null && value != undefined && value != '';
        }
        return Array.isArray(value) && value.length > 0;
      });
    } else if (field.type === FIELD_TYPES.DATE_RANGE) {
      const customMessage = this.getCustomRequiredMessage(field);
      return schema.test('date-range-required', customMessage, (value) => {
        // Check if value exists and has the proper structure
        if (!value || typeof value !== 'object') {
          return false;
        }
        // Check if both startDate and endDate are actual Date objects
        return value.startDate instanceof Date && value.endDate instanceof Date;
      });
    } else if (
      field.type === FIELD_TYPES.DATE ||
      field.type === FIELD_TYPES.DATETIME
    ) {
      const customMessage = this.getCustomRequiredMessage(field);
      return schema.test('date-required', customMessage, (value) => {
        return value != null && value != undefined && value != '';
      });
    } else if (field.type === FIELD_TYPES.TIME) {
      const customMessage = this.getCustomRequiredMessage(field);
      return schema.test('time-required', customMessage, (value) => {
        return value != null && value != undefined && value != '';
      });
    } else if (field.type === FIELD_TYPES.SELECT) {
      const customMessage = this.getCustomRequiredMessage(field);
      return schema.test('select-required', customMessage, (value) => {
        return value != null && value != undefined && value != '';
      });
    } else {
      // For other field types (TEXT, TEXTAREA, EMAIL, PASSWORD, PHONE, NUMBER, FILE, etc.)
      const customMessage = this.getCustomRequiredMessage(field);
      return schema.required(customMessage);
    }
  }

  private static buildFieldValidation(field: FormField): Yup.Schema<any> {
    let schema: Yup.Schema<any> = Yup.mixed();

    // Set base type based on field type
    switch (field.type) {
      case FIELD_TYPES.TEXT:
      case FIELD_TYPES.TEXTAREA:
      case FIELD_TYPES.PASSWORD:
      case FIELD_TYPES.PHONE:
      case FIELD_TYPES.FILE:
        schema = Yup.string().nullable();
        break;
      case FIELD_TYPES.NUMBER:
        schema = Yup.number();
        break;
      case FIELD_TYPES.EMAIL:
        schema = Yup.string().email();
        break;
      case FIELD_TYPES.DATE:
        schema = Yup.date();
        break;
      case FIELD_TYPES.DATETIME:
        if (field.mode === 'NUMBER_PICKER') {
          schema = Yup.number()
            .typeError('Invalid day')
            .integer('Day must be a whole number')
            .min(1, 'Day must be at least 1')
            .max(31, 'Day cannot be greater than 31');
        } else {
          schema = Yup.date();
        }
        break;
      case FIELD_TYPES.TIME:
        schema = Yup.string();
        break;
      case FIELD_TYPES.DATE_RANGE:
        // For date range, we'll build the schema with individual field validation
        // This will be handled in applyValidationRule for DATE_RANGE fields
        schema = Yup.object()
          .shape({
            startDate: Yup.date().nullable(),
            endDate: Yup.date().nullable(),
          })
          .test(
            'date-range',
            'End date must be greater than or equal to start date',
            function (value) {
              if (!value || !value.startDate || !value.endDate) return true;
              return value.endDate >= value.startDate;
            }
          );
        break;
      case FIELD_TYPES.CHECKBOX:
        // Handle checkbox fields based on multiple property
        if (field.multiple === true) {
          schema = Yup.array().strict();
        } else {
          schema = Yup.mixed(); // Single checkbox can be any value
        }
        break;
      case FIELD_TYPES.SWITCH:
        // For switch fields, we need to handle both single and multiple cases
        // Single switch (one option) returns boolean, multiple switches return array
        if (field.options && field.options.length === 1) {
          schema = Yup.boolean();
        } else {
          schema = Yup.array().of(Yup.mixed()).strict();
        }
        break;
      case FIELD_TYPES.RADIO:
      case FIELD_TYPES.SELECT:
      case FIELD_TYPES.CHIPS:
      case FIELD_TYPES.FILE:
        schema = Yup.mixed().nullable();
        break;
      case FIELD_TYPES.MULTI_SELECT:
        schema = Yup.array();
        break;
      default:
        schema = Yup.string();
    }


    if (field.validation) {
      field.validation.forEach((rule: ValidationRule) => {
        schema = this.applyValidationRule(schema, rule, field);
      });
    }

    // Apply required validation
    if (field.required) {
      schema = this.applyRequiredValidation(schema, field);
    }

    // Apply conditional validation using Yup's when()
    if (field.conditional) {
      schema = this.applyConditionalValidation(schema, field);
    }

    return schema;
  }

  private static applyValidationRule(
    schema: Yup.Schema<any>,
    rule: ValidationRule,
    field: FormField
  ): Yup.Schema<any> {
    const resolvedMessage = this.resolveMessage(rule.message);

    switch (rule.type) {
      case 'required':
        return schema.required(resolvedMessage || t('errorCodes.E590001'));

      case 'minLength':
        if (typeof rule.value === 'number') {
          return (schema as Yup.StringSchema).min(
            rule.value,
            resolvedMessage || `Minimum length is ${rule.value}`
          );
        }
        break;

      case 'maxLength':
        if (typeof rule.value === 'number') {
          return (schema as Yup.StringSchema).max(
            rule.value,
            resolvedMessage || `Maximum length is ${rule.value}`
          );
        }
        break;

      case 'min':
        if (typeof rule.value === 'number') {
          return (schema as Yup.NumberSchema).min(
            rule.value,
            resolvedMessage || `Minimum value is ${rule.value}`
          );
        }
        break;

      case 'max':
        if (typeof rule.value === 'number') {
          return (schema as Yup.NumberSchema).max(
            rule.value,
            resolvedMessage || `Maximum value is ${rule.value}`
          );
        }
        break;

      case 'pattern':
        if (rule.pattern) {
          // Always ensure we have a string message
          const errorMessage =
            resolvedMessage && typeof resolvedMessage === 'string'
              ? resolvedMessage
              : 'Invalid format';

          // Debug: Log if message resolution fails
          if (!resolvedMessage || typeof resolvedMessage !== 'string') {
            console.warn(
              '[ValidationBuilder] Pattern validation message not resolved:',
              {
                ruleMessage: rule.message,
                resolvedMessage,
                errorMessage,
              }
            );
          }

          return (schema as Yup.StringSchema).matches(
            new RegExp(rule.pattern),
            errorMessage
          );
        }
        break;

      case 'custom':
        if (rule.custom) {
          const custom = rule.custom;
          return schema.test(
            'custom',
            resolvedMessage || 'Invalid value',
            function (value) {
              // empty values are handled by the required rule
              if (value === undefined || value === null || value === '') {
                return true;
              }
              const result = custom(value);
              return typeof result === 'string'
                ? this.createError({message: result})
                : result;
            }
          );
        }
        break;

      case 'email':
        return (schema as Yup.StringSchema).email(
          resolvedMessage || t('errorCodes.E800846')
        );

      case 'phone':
        return (schema as Yup.StringSchema).matches(
          /^[\+]?[1-9][\d]{0,15}$/,
          resolvedMessage || t('errorCodes.E800847')
        );
      case 'minDate':
        if (rule.value) {
          let minDate = rule.value;
          if (rule.value === 'now') {
            minDate = new Date();
          }

          // Special handling for DATE_RANGE fields
          if (field.type === FIELD_TYPES.DATE_RANGE) {
            const minDateStr =
              minDate instanceof Date
                ? minDate.toLocaleDateString()
                : String(minDate);
            return (schema as Yup.ObjectSchema<any>)
              .shape({
                startDate: Yup.date()
                  .nullable()
                  .min(
                    minDate,
                    resolvedMessage || `Start date must be on or after ${minDateStr}`
                  ),
                endDate: Yup.date()
                  .nullable()
                  .min(
                    minDate,
                    resolvedMessage || `End date must be on or after ${minDateStr}`
                  ),
              })
              .test(
                'date-range',
                'End date must be greater than or equal to start date',
                function (value) {
                  if (!value || !value.startDate || !value.endDate) return true;
                  return value.endDate >= value.startDate;
                }
              );
          }

          return (schema as Yup.DateSchema).min(
            minDate,
            resolvedMessage || `Date must be after ${minDate}`
          );
        }
        break;

      case 'maxDate':
        if (rule.value) {
          let maxDate = rule.value;
          if (rule.value === 'now') {
            maxDate = new Date();
          }

          // Special handling for DATE_RANGE fields
          if (field.type === FIELD_TYPES.DATE_RANGE) {
            const maxDateStr =
              maxDate instanceof Date
                ? maxDate.toLocaleDateString()
                : String(maxDate);
            return (schema as Yup.ObjectSchema<any>)
              .shape({
                startDate: Yup.date()
                  .nullable()
                  .max(
                    maxDate,
                    resolvedMessage || `Start date must be on or before ${maxDateStr}`
                  ),
                endDate: Yup.date()
                  .nullable()
                  .max(
                    maxDate,
                    resolvedMessage || `End date must be on or before ${maxDateStr}`
                  ),
              })
              .test(
                'date-range',
                'End date must be greater than or equal to start date',
                function (value) {
                  if (!value || !value.startDate || !value.endDate) return true;
                  return value.endDate >= value.startDate;
                }
              );
          }

          return (schema as Yup.DateSchema).max(
            maxDate,
            resolvedMessage || `Date must be before ${maxDate}`
          );
        }
        break;
    }

    return schema;
  }

  /**
   * Helper function to get nested value from object using dot notation path
   */
  private static getNestedValue(obj: any, path: string): any {
    if (!obj || typeof path !== 'string') return undefined;
    try {
      return path.split('.').reduce((acc, key) => acc?.[key], obj);
    } catch {
      return undefined;
    }
  }

  /**
   * Validates if a value is a valid Yup schema
   */
  private static isValidYupSchema(value: any): value is Yup.Schema<any> {
    return (
      value &&
      typeof value === 'object' &&
      typeof (value as any).validate === 'function' &&
      typeof (value as any).isValid === 'function' &&
      typeof (value as any).cast === 'function'
    );
  }

  /**
   * Helper function to set nested value in object using dot notation path
   */
  private static setNestedValue(
    obj: Record<string, any>,
    path: string,
    value: any
  ): void {
    const keys = path.split('.');
    let current = obj;
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (!current[key] || typeof current[key] !== 'object') {
        current[key] = {};
      }
      current = current[key];
    }
    current[keys[keys.length - 1]] = value;
  }

  /**
   * Extract field name relative to prefix
   */
  private static extractFieldName(fieldName: string, prefix: string): string {
    if (!prefix) return fieldName;
    const escapedPrefix = prefix.replace(/\./g, '\\.');
    return fieldName.replace(new RegExp(`^${escapedPrefix}\\.`), '');
  }

  /**
   * Recursively build nested Yup schema structure
   */
  private static buildNestedSchema(
    fields: FormField[],
    prefix: string = ''
  ): Record<string, Yup.Schema<any>> {
    const schemaShape: Record<string, Yup.Schema<any>> = {};
    const fieldMap = new Map<string, FormField[]>();

    // Group fields by their first-level key
    fields.forEach((field) => {
      // Skip fields without names (e.g., bank field type with nested fields)
      if (!field.name) {
        return;
      }
      const fieldName = this.extractFieldName(field.name, prefix);
      const firstDot = fieldName.indexOf('.');

      if (firstDot === -1) {
        // This is a leaf field (no more nesting)
        const leafKey = '__leaf__';
        if (!fieldMap.has(leafKey)) {
          fieldMap.set(leafKey, []);
        }
        fieldMap.get(leafKey)!.push(field);
      } else {
        // This field has more nesting levels
        const firstKey = fieldName.substring(0, firstDot);
        if (!fieldMap.has(firstKey)) {
          fieldMap.set(firstKey, []);
        }
        fieldMap.get(firstKey)!.push(field);
      }
    });

    // Process leaf fields (fields at this level)
    const leafFields = fieldMap.get('__leaf__') || [];
    leafFields.forEach((field) => {
      const fieldName = this.extractFieldName(field.name, prefix);
      try {
        const fieldSchema = this.buildFieldValidation(field);
        if (this.isValidYupSchema(fieldSchema)) {
          schemaShape[fieldName] = fieldSchema;
        }
      } catch {
        // Silently skip invalid schemas to prevent form breakage
        
      }
    });

    // Process nested fields (fields with more levels)
    fieldMap.forEach((nestedFields, key) => {
      if (key !== '__leaf__') {
        const newPrefix = prefix ? `${prefix}.${key}` : key;
        try {
          const nestedSchema = this.buildNestedSchema(nestedFields, newPrefix);
          // Only create nested schema if there are fields in it
          if (Object.keys(nestedSchema).length > 0) {
            // Filter and validate all nested schemas are valid Yup schemas
            const validNestedSchema: Record<string, Yup.Schema<any>> = {};
            Object.entries(nestedSchema).forEach(([nestedKey, nestedValue]) => {
              if (this.isValidYupSchema(nestedValue)) {
                validNestedSchema[nestedKey] = nestedValue;
              }
            });

            if (Object.keys(validNestedSchema).length > 0) {
              try {
                const nestedObjectSchema =
                  Yup.object().shape(validNestedSchema);
                if (this.isValidYupSchema(nestedObjectSchema)) {
                  schemaShape[key] = nestedObjectSchema;
                }
              } catch {
                // Silently skip invalid nested schemas
              }
            }
          }
        } catch {
          // Silently skip errors in nested schema building to prevent form breakage
        }
      }
    });

    return schemaShape;
  }

  public static buildSchema(fields: FormField[]): Yup.ObjectSchema<any> {
    if (!fields || fields.length === 0) {
      return Yup.object().shape({});
    }

    try {
      const schemaShape = this.buildNestedSchema(fields);

      // Filter to ensure all values are valid Yup schemas
      const validatedSchemaShape: Record<string, Yup.Schema<any>> = {};
      Object.entries(schemaShape).forEach(([key, value]) => {
        if (this.isValidYupSchema(value)) {
          validatedSchemaShape[key] = value;
        }
      });

      // Return empty schema if no valid schemas found
      if (Object.keys(validatedSchemaShape).length === 0) {
        return Yup.object().shape({});
      }

      return Yup.object().shape(validatedSchemaShape);
    } catch {
      // Return empty schema on error to prevent form breakage
      return Yup.object().shape({});
    }
  }

  private static applyConditionalValidation(
    schema: Yup.Schema<any>,
    field: FormField
  ): Yup.Schema<any> {
    if (!field.conditional?.show) {
      return schema;
    }

    // Handle conditional required validation
    const requiredConditions = field.conditional.show.filter(
      (dep) => dep.action === 'required'
    );

    if (requiredConditions.length > 0) {
      // Apply when() for each required condition
      requiredConditions.forEach((condition, index) => {
        schema = schema.when(condition.field, {
          is: (value: any) =>
            this.evaluateCondition(condition, { [condition.field]: value }),
          then: (schema) => {
            // Field becomes required when condition is met - use shared validation logic
            return this.applyRequiredValidation(schema, field);
          },
          otherwise: (schema) => schema.optional(),
        });
      });
    }

    return schema;
  }

  /**
   * Get custom required message from field validation rules
   */
  private static getCustomRequiredMessage(field: FormField): string {
    const requiredRule = field.validation?.find(
      (rule) => rule.type === VALIDATION_TYPES.REQUIRED
    );
    return typeof requiredRule?.message === 'object' ? t(requiredRule.message.key) : requiredRule?.message || t('errorCodes.E590001');
  }

  /**
   * Evaluate a single dependency condition
   */
  static evaluateCondition(
    condition: FieldDependency,
    values: Record<string, any>
  ): boolean {
    // Get value from nested structure if field name contains dots
    const fieldValue = condition.field.includes('.')
      ? this.getNestedValue(values, condition.field)
      : values[condition.field];
    const conditionValue = condition.value;

    switch (condition.operator) {
      case OPERATORS.EQUALS:
        return fieldValue === conditionValue;

      case OPERATORS.NOT_EQUALS:
        return fieldValue !== conditionValue;

      case OPERATORS.CONTAINS:
        if (Array.isArray(fieldValue)) {
          return fieldValue.includes(conditionValue);
        }
        return String(fieldValue).includes(String(conditionValue));

      case OPERATORS.NOT_CONTAINS:
        if (Array.isArray(fieldValue)) {
          return !fieldValue.includes(conditionValue);
        }
        return !String(fieldValue).includes(String(conditionValue));

      case OPERATORS.GREATER_THAN:
        return Number(fieldValue) > Number(conditionValue);

      case OPERATORS.LESS_THAN:
        return Number(fieldValue) < Number(conditionValue);

      case OPERATORS.GREATER_THAN_EQUAL:
        return Number(fieldValue) >= Number(conditionValue);

      case OPERATORS.LESS_THAN_EQUAL:
        return Number(fieldValue) <= Number(conditionValue);

      case OPERATORS.IN:
        if (Array.isArray(conditionValue)) {
          return conditionValue.includes(fieldValue);
        }
        return false;

      case OPERATORS.NOT_IN:
        if (fieldValue == null || fieldValue == undefined || fieldValue == '') {
          return false;
        }
        if (Array.isArray(conditionValue)) {
          return !conditionValue.includes(fieldValue);
        }

        return true;

      case OPERATORS.HAS_VALUE:
        return this.hasValidValue(condition.field, values);

      case OPERATORS.IS_EMPTY:
        return !this.hasValidValue(condition.field, values);

      case OPERATORS.MEETS_MIN_LENGTH:
        if (typeof conditionValue === 'number') {
          return this.meetsMinLength(condition.field, conditionValue, values);
        }
        return false;

      case OPERATORS.MEETS_MAX_LENGTH:
        if (typeof conditionValue === 'number') {
          return this.meetsMaxLength(condition.field, conditionValue, values);
        }
        return false;

      case OPERATORS.IS_VALID:
        return conditionValue === true
          ? this.hasValidValue(condition.field, values)
          : true;

      default:
        return true;
    }
  }

  /**
   * Check if a field has a valid value (not empty, null, or undefined)
   */
  public static hasValidValue(
    fieldName: string,
    values: Record<string, any>
  ): boolean {
    // Get value from nested structure if field name contains dots
    const value = fieldName.includes('.')
      ? this.getNestedValue(values, fieldName)
      : values[fieldName];

    if (value === null || value === undefined) {
      return false;
    }

    if (typeof value === 'string') {
      return value.trim().length > 0;
    }

    if (Array.isArray(value)) {
      return value.length > 0;
    }

    if (typeof value === 'number') {
      return !isNaN(value);
    }

    if (typeof value === 'boolean') {
      return true; // Boolean values are always valid
    }

    return true;
  }

  /**
   * Check if a field value meets minimum length requirement
   */
  public static meetsMinLength(
    fieldName: string,
    minLength: number,
    values: Record<string, any>
  ): boolean {
    // Get value from nested structure if field name contains dots
    const value = fieldName.includes('.')
      ? this.getNestedValue(values, fieldName)
      : values[fieldName];

    if (typeof value === 'string') {
      return value.length >= minLength;
    }

    if (Array.isArray(value)) {
      return value.length >= minLength;
    }

    return false;
  }

  /**
   * Check if a field value meets maximum length requirement
   */
  public static meetsMaxLength(
    fieldName: string,
    maxLength: number,
    values: Record<string, any>
  ): boolean {
    // Get value from nested structure if field name contains dots
    const value = fieldName.includes('.')
      ? this.getNestedValue(values, fieldName)
      : values[fieldName];

    if (typeof value === 'string') {
      return value.length <= maxLength;
    }

    if (Array.isArray(value)) {
      return value.length <= maxLength;
    }

    return false;
  }
}
