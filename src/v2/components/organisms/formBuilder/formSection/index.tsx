import React, { useMemo } from 'react';
import { View } from 'react-native';
import { IFormSectionProps } from '../types';
import { DependencyResolver } from '../utils/dependencyResolver';
import FormField from '../formField';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Title from '../../../atoms/title';
import SubTitle from '../../../atoms/subTitle';
import { ValidationSchemaBuilder } from '../utils/validationBuilder';
import { IDropDownOption } from '../../form/dropDownListField';


/**
 * Helper function to get nested value from dot notation path
 */
const getNestedValue = (obj: any, path: string): any => {
  if (!obj || typeof path !== 'string') return undefined;
  try {
    return path.split('.').reduce((acc, key) => acc?.[key], obj);
  } catch {
    return undefined;
  }
};

/**
 * Get field value, error, or touched state from Formik values/errors/touched
 * Handles both flat and nested field names
 */
const getFieldState = (
  state: any,
  fieldName: string,
  isNested: boolean
): any => {
  return isNested ? getNestedValue(state, fieldName) : state[fieldName];
};

const FormSection: React.FC<IFormSectionProps> = ({
  section,
  values,
  errors,
  touched,
  setFieldValue,
  setFieldTouched,

}) => {
  const viewStyle = useStyle(styles);

  // Separate fields with and without conditional logic
  const { staticFields, conditionalFieldsList } = useMemo(() => {
    const staticFieldsList: typeof section.fields = [];
    const conditionalFieldsList: typeof section.fields = [];

    section.fields.forEach((field) => {
      if (!field.name && field.type !== 'bank') return;

      // Fields without conditional logic are always visible
      if (!field.conditional?.show && !field.conditional?.hide) {
        staticFieldsList.push(field);
      } else {
        conditionalFieldsList.push(field);
      }
    });

    return {
      staticFields: staticFieldsList,
      conditionalFieldsList: conditionalFieldsList,
    };
  }, [section.fields]);

  // Get dependency field names that affect conditional visibility or disabled state
  const dependencyFieldNames = useMemo(() => {
    const fieldNames = new Set<string>();
    const allFields = [...conditionalFieldsList, ...staticFields];
    allFields.forEach((field) => {
      if (field.conditional?.show) {
        field.conditional.show.forEach((dep) => {
          if (dep.field) fieldNames.add(dep.field);
        });
      }
      if (field.conditional?.hide) {
        field.conditional.hide.forEach((dep) => {
          if (dep.field) fieldNames.add(dep.field);
        });
      }
      if (field.conditional?.disable) {
        field.conditional.disable.forEach((dep) => {
          if (dep.field) fieldNames.add(dep.field);
        });
      }
    });
    return Array.from(fieldNames);
  }, [conditionalFieldsList, staticFields]);

  // Build a stable key string from only the values that affect conditional visibility.
  // Previously, conditionalValues was an object derived from `values` (always a new ref),
  // so the useMemo downstream always recomputed. Using a serialized key means we only
  // recompute when the ACTUAL relevant values change.
  const conditionalValuesKey = useMemo(() => {
    if (dependencyFieldNames.length === 0) return '';
    return dependencyFieldNames
      .map((fieldName) => {
        const isNested = fieldName.includes('.');
        const val = isNested
          ? getNestedValue(values, fieldName)
          : values[fieldName];
        return `${fieldName}:${JSON.stringify(val)}`;
      })
      .join('|');
  }, [values, dependencyFieldNames]);

  // Filter visible conditional fields based on dependencies
  // Only recalculate when the serialized key of relevant values changes
  const visibleConditionalFields = useMemo(() => {
    return conditionalFieldsList.filter((field) => {
      return DependencyResolver.shouldShowField(field, values);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conditionalFieldsList, conditionalValuesKey]);

  // Combine static and conditional fields, then sort
  const visibleFields = useMemo(() => {
    const allFields = [...staticFields, ...visibleConditionalFields];
    return allFields.sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [staticFields, visibleConditionalFields]);

  // Memoize callbacks for static fields to prevent re-renders
  // Static fields don't change visibility, so their callbacks stay stable
  const staticFieldCallbacks = useMemo(() => {
    const callbacks = new Map<
      string,
      {
        onChange: (value: any) => void;
        onCountryChange: (value: IDropDownOption) => void;
        onBlur: () => void;
      }
    >();

    staticFields.forEach((field) => {
      if (field.name) {
        callbacks.set(field.name, {
          onChange: (value: any) => {
            setFieldValue(field.name!, value);
          },
          onCountryChange: (value: IDropDownOption) => {
            setFieldValue(`${field.name}.countryCode`, value);
            setFieldValue(`${field.name}`, "");
          },
          onBlur: () => {
            setFieldTouched(field.name!, true);
          },
        });
      }
    });

    return callbacks;
  }, [staticFields, setFieldValue, setFieldTouched]);

  // Memoize required state for static fields (they don't have conditional required logic)
  const staticFieldRequired = useMemo(() => {
    const requiredMap = new Map<string, boolean>();
    staticFields.forEach((field) => {
      if (field.name) {
        // Static fields without conditional logic - just use the required property
        requiredMap.set(field.name, field.required || false);
      }
    });
    return requiredMap;
  }, [staticFields]);

  // Check if section should be visible
  const shouldShowSection = useMemo(() => {
    return visibleFields.length > 0;
  }, [visibleFields]);

  if (!shouldShowSection) {
    return null;
  }

  return (
    <View style={viewStyle.container}>
      {/* Section Header */}
      <View style={viewStyle.header}>
        {section.title && <Title label={section.title} textSize='XXL' />}
        {section.description && <SubTitle label={section.description} />}
      </View>

      {/* Section Fields */}
      <View style={viewStyle.fields}>
        {visibleFields.map((field) => {
          // Bank fields don't have a top-level name, use empty string for key
          const fieldName =
            field.name ||
            (field.type === 'bank' ? `bank-${field.order || 0}` : '');
          const isNested = field.name ? field.name.includes('.') : false;
          const fieldValue = field.name
            ? getFieldState(values, field.name, isNested)
            : undefined;
          const fieldError = field.name
            ? getFieldState(errors, field.name, isNested)
            : undefined;
          const fieldTouched = field.name
            ? getFieldState(touched, field.name, isNested)
            : undefined;

          // Check if this is a static field (for optimization)
          const isStaticField = field.name
            ? staticFieldRequired.has(field.name)
            : false;

          // Use memoized required state for static fields, calculate for conditional fields
          const isFieldRequired =
            isStaticField && field.name
              ? staticFieldRequired.get(field.name) || false
              : DependencyResolver.isFieldRequired(field, values);

          // Compute disabled state from conditional.disable rules
          const isConditionallyDisabled = field.conditional?.disable
            ? DependencyResolver.shouldDisableField(field, values)
            : false;


          // Only pass formValues to fields that actually need it
          // (fields with helpTextResolver, dynamic options, or conditional logic)
          const needsFormValues =
            (field as any).helpTextResolver ||
            field.conditional?.show ||
            field.conditional?.hide ||
            field.conditional?.disable ||
            ((field as any).options &&
              typeof (field as any).options === 'function');

          // Use memoized callbacks for static fields, inline for conditional fields
          const staticCallbacks =
            isStaticField && field.name
              ? staticFieldCallbacks.get(field.name)
              : null;
          const onChange =
            staticCallbacks?.onChange ||
            ((value: any) => {
              if (field.name) {
                setFieldValue(field.name, value);
              }
            });

          const onCountryChange = staticCallbacks?.onCountryChange ||
            ((value: any) => {
              if (field.name) {
                setFieldValue(field.name, value);
              }
            });

          const onBlur =
            staticCallbacks?.onBlur ||
            (() => {
              if (field.name) {
                setFieldTouched(field.name, true);
              }
            });

          return (
            <FormField
              key={fieldName}
              field={field}
              value={fieldValue}
              onChange={onChange}
              onCountryChange={onCountryChange}
              onBlur={onBlur}
              error={fieldError}
              touched={fieldTouched}
              disabled={field.disabled || isConditionallyDisabled}
              required={isFieldRequired}
              formValues={needsFormValues ? values : undefined}
              setFieldValue={setFieldValue}
            />
          );
        })}
      </View>
    </View>
  );
};

export default React.memo(FormSection);
