import {FormField, FieldDependency, DependencyType} from '../types';
import {OPERATORS, FIELD_TYPES} from '../constants';
import {ValidationSchemaBuilder} from './validationBuilder';

export class DependencyResolver {
  /**
   * Check if a field should be visible based on its dependencies
   */
  public static shouldShowField(
    field: FormField,
    values: Record<string, any>
  ): boolean {
    if (!field.conditional?.show && !field.conditional?.hide) {
      return true;
    }

    // Check show conditions - ANY condition can make the field show
    if (field.conditional.show && field.conditional.show.length > 0) {
      const shouldShow = field.conditional.show.some((condition) =>
        ValidationSchemaBuilder.evaluateCondition(condition, values)
      );
      if (!shouldShow) {
        return false;
      }
    }

    // Check hide conditions - ANY condition can hide the field
    if (field.conditional.hide && field.conditional.hide.length > 0) {
      const shouldHide = field.conditional.hide.some((condition) =>
        ValidationSchemaBuilder.evaluateCondition(condition, values)
      );
      if (shouldHide) {
        return false;
      }
    }

    return true;
  }

  /**
   * Check if a field should be disabled based on its conditional.disable rules
   */
  public static shouldDisableField(
    field: FormField,
    values: Record<string, any>
  ): boolean {
    if (!field.conditional?.disable || field.conditional.disable.length === 0) {
      return false;
    }

    // ANY disable condition being met will disable the field
    return field.conditional.disable.some((condition) =>
      ValidationSchemaBuilder.evaluateCondition(condition, values)
    );
  }

  public static isFieldRequired(
    field: FormField,
    values: Record<string, any>
  ): boolean {
    // If field is explicitly set to not required, return false
    if (field.required === false) {
      return false;
    }

    // If no conditional logic, return the field's required property
    if (!field.conditional) {
      return field.required || false;
    }

    // Check if field should be shown (if it's hidden, it can't be required)
    if (!this.shouldShowField(field, values)) {
      return false;
    }

    // Check conditional required logic
    if (field.conditional.show && field.conditional.show.length > 0) {
      // Look for any show condition that has action: 'required'
      const hasRequiredAction = field.conditional.show.some((dependency) => {
        if (dependency.action === 'required') {
          // If the condition is met, the field becomes required
          return ValidationSchemaBuilder.evaluateCondition(dependency, values);
        }
        return false;
      });

      // If we found a required action and the condition is met, return true
      if (hasRequiredAction) {
        return true;
      }
    }

    // If no conditional required logic found, return the field's original required property
    return field.required || false;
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
   * Get the initial values for all fields, considering dependencies
   */
  public static getInitialValues(fields: FormField[]): Record<string, any> {
    const initialValues: Record<string, any> = {};

    fields.forEach((field) => {
      // Handle bank fields - they have nested fields that need initial values
      if (field.type === FIELD_TYPES.BANK && (field as any).fields) {
        const bankFields = (field as any).fields;
        
        // Process reference field (e.g., IFSC code)
        if (bankFields.reference?.name) {
          const refName = bankFields.reference.name;
          if (refName.includes('.')) {
            this.setNestedValue(initialValues, refName, '');
          } else {
            initialValues[refName] = '';
          }
        }
        
        // Process bank field
        if (bankFields.bank?.name) {
          const bankName = bankFields.bank.name;
          if (bankName.includes('.')) {
            this.setNestedValue(initialValues, bankName, '');
          } else {
            initialValues[bankName] = '';
          }
        }
        
        // Process branch field
        if (bankFields.branch?.name) {
          const branchName = bankFields.branch.name;
          if (branchName.includes('.')) {
            this.setNestedValue(initialValues, branchName, '');
          } else {
            initialValues[branchName] = '';
          }
        }
        
        // Skip processing the top-level bank field itself
        return;
      }

      let defaultValue: any;

      if (field.defaultValue !== undefined) {
        defaultValue = field.defaultValue;
      } else {
        // Set default values based on field type
        switch (field.type) {
          case FIELD_TYPES.CHECKBOX:
            // Handle checkbox fields based on multiple property
            if (field.multiple === true) {
              defaultValue = []; // Multiple selection defaults to empty array
            } else {
              defaultValue = false; // Single selection defaults to false
            }
            break;
          case FIELD_TYPES.SWITCH:
            // Handle switch fields based on number of options
            if (field.options && field.options.length === 1) {
              defaultValue = false; // Single switch defaults to false
            } else {
              defaultValue = []; // Multiple switches default to empty array
            }
            break;
          case FIELD_TYPES.RADIO:
          case FIELD_TYPES.SELECT:
            defaultValue = '';
            break;
          case FIELD_TYPES.MULTI_SELECT:
            defaultValue = [];
            break;
          case FIELD_TYPES.NUMBER:
            defaultValue = null;
            break;
          case FIELD_TYPES.DATE_RANGE:
            defaultValue = {
              startDate: null,
              endDate: null,
            };
            break;
          case FIELD_TYPES.TEXT:
          case FIELD_TYPES.TEXTAREA:
          case FIELD_TYPES.PASSWORD:
          case FIELD_TYPES.PHONE:
          case FIELD_TYPES.EMAIL:
          case FIELD_TYPES.FILE:
            defaultValue = '';
          default:
            defaultValue = '';
        }
      }

      // Skip fields without names (other than bank fields which are handled above)
      if (!field.name) {
        return;
      }

      // If field name contains dots, create nested structure
      if (field.name.includes('.')) {
        this.setNestedValue(initialValues, field.name, defaultValue);
      } else {
        initialValues[field.name] = defaultValue;
      }
    });

    return initialValues;
  }
}
