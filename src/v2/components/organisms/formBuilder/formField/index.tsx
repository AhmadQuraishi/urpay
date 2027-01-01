import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import { IFormFieldProps } from '../types';
import { FieldFactory } from '../utils/fieldFactory';
import { FIELD_TYPES } from '../constants';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import InputFieldHint from '../../../atoms/inputFieldHint';
import { FIELD_STATE_TYPES } from '../../../atoms/inputField/constants';
import { t } from 'i18next';

const FormField: React.FC<IFormFieldProps> = ({
  field,
  value,
  onChange,
  onCountryChange,
  onBlur,
  error,
  touched,
  disabled,
  required,
  formValues,
  setFieldValue,
}) => {
  const viewStyle = useStyle(styles);
  const resolvedHelpText = useMemo(() => {
    if (typeof field.helpTextResolver === 'function') {
      try {
        return field.helpTextResolver({
          values: formValues ?? {},
          field,
        });
      } catch (error) {
        console.warn(
          `helpTextResolver failed for field "${field.name}":`,
          error
        );
      }
    }
    return field.helpText;
  }, [field, formValues]);
  // Render field label
  const renderLabel = useMemo(() => {
    // Don't render label for date range fields (they have their own labels)
    if (
      field.type !== FIELD_TYPES.RADIO &&
      field.type !== FIELD_TYPES.SWITCH &&
      field.type !== FIELD_TYPES.CHECKBOX &&
      field.type !== FIELD_TYPES.CHIPS
    ) {
      return null;
    }

    // Only render if label exists and is a string
    if (!field.label || typeof field.label !== 'string') {
      return null;
    }

    return (
      <View style={viewStyle.labelContainer}>
        <Text style={[viewStyle.label, required && viewStyle.requiredLabel]}>
          {t(field.label)}
          {required && <Text style={viewStyle.required}> *</Text>}
        </Text>
      </View>
    );
  }, [field, required, viewStyle]);

  // Render field input using factory
  const renderInput = useMemo(() => {
    return FieldFactory.createField({
      field,
      value,
      onChange,
      onBlur,
      error,
      touched,
      disabled,
      required,
      formValues,
      resolvedHelpText,
      setFieldValue,
      onCountryChange
    });
  }, [
    field,
    value,
    onChange,
    onBlur,
    error,
    touched,
    disabled,
    required,
    formValues,
    resolvedHelpText,
    setFieldValue,
  ]);

  // Render error message
  const renderError = useMemo(() => {
    if (!error || !touched) {
      return null;
    }

    // Hide error message for field types that handle errors internally
    const fieldTypesWithInternalErrors = [
      FIELD_TYPES.TEXT,
      FIELD_TYPES.NUMBER,
      FIELD_TYPES.EMAIL,
      FIELD_TYPES.PASSWORD,
      FIELD_TYPES.PHONE,
      FIELD_TYPES.SELECT,
      FIELD_TYPES.DATE,
      FIELD_TYPES.DATETIME,
      FIELD_TYPES.TIME,
      FIELD_TYPES.DATE_RANGE,
      FIELD_TYPES.CREDIT_CARD,
      FIELD_TYPES.TEXTAREA,
    ];

    // Add comment to clarify which fields show errors externally
    // Fields not in this list will show errors via renderError (e.g., SWITCH, CHECKBOX, RADIO)

    if (fieldTypesWithInternalErrors.includes(field.type as any)) {
      return null;
    }

    // Convert error to string if it's an object
    const errorMessage =
      typeof error === 'string' ? error : JSON.stringify(error);

    return (
      <InputFieldHint
        type={FIELD_STATE_TYPES.ERROR}
        label={errorMessage ?? ''}
      />
    );
  }, [error, touched, field.type, field.name, viewStyle]);

  return (
    <View style={[viewStyle.container]}>
      {field.label && renderLabel}
      {renderInput}
      {renderError}
    </View>
  );
};

// Custom comparison function to prevent unnecessary re-renders
// For static fields (without formValues), only re-render if value, error, touched, or required change
const areEqual = (prevProps: IFormFieldProps, nextProps: IFormFieldProps) => {
  // If formValues is not provided (static field), do a more strict comparison
  if (!prevProps.formValues && !nextProps.formValues) {
    return (
      prevProps.field === nextProps.field &&
      prevProps.value === nextProps.value &&
      prevProps.error === nextProps.error &&
      prevProps.touched === nextProps.touched &&
      prevProps.disabled === nextProps.disabled &&
      prevProps.required === nextProps.required &&
      prevProps.onChange === nextProps.onChange &&
      prevProps.onBlur === nextProps.onBlur &&
      prevProps.setFieldValue === nextProps.setFieldValue
    );
  }
  
  // For fields with formValues (conditional fields), use default shallow comparison
  // but still check critical props
  return (
    prevProps.field === nextProps.field &&
    prevProps.value === nextProps.value &&
    prevProps.error === nextProps.error &&
    prevProps.touched === nextProps.touched &&
    prevProps.disabled === nextProps.disabled &&
    prevProps.required === nextProps.required
  );
};

export default React.memo(FormField, areEqual);
