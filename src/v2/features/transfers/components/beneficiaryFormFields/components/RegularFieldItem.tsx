/**
 * Regular field: text input or dropdown (enumerated / URL-based)
 */

import React, {useCallback, useEffect, useMemo, useRef} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useField, useFormikContext} from 'formik';
import InputField from 'src/v2/components/atoms/inputField';
import DropDownListField from 'src/v2/components/organisms/form/dropDownListField';
import CustomDatePicker from 'src/v2/components/molecules/customDatePicker';
import {DatePickerMode} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/enum';
import {useStyle} from 'src/Theme/useStyle';
import {useDynamicFieldOptions} from '../hooks/useDynamicFieldOptions';
import {
  getEnumeratedOptions,
  getKeyboardType,
  getFieldLabel,
  getValueFromSelected,
  isDateField,
  getDateFormatFromField,
  parseMaxDate,
} from '../utils';
import {styles} from '../styles';
import type {RegularFieldItemProps} from '../types';
import { findLabelKey } from '../../../business/utils/displayLabel';
import languageUtil from 'src/util/languageUtil';

const RegularFieldItem: React.FC<RegularFieldItemProps> = ({
  field,
  loading = false,
  countryCode,
  currencyCode,
  deliveryOption,
  disabled = false,
}) => {
  const {t} = useTranslation();
  const inputHintLabel = field?.exampleFormat
    ? languageUtil.t(field.exampleFormat)
    : undefined;
  const viewStyle = useStyle(styles);
  const formikContext = useFormikContext<Record<string, any>>();
  const {values} = formikContext;
  const fieldName = field.fieldName;
  const [formikField, formikMeta, formikHelpers] = useField(fieldName);
  const [_, __, formikOptionsHelpers] = useField(`${fieldName}_option`); // For dynamic options if needed

  // Visibility can toggle at runtime (dependentFields); must not gate any hook call below.
  const isHiddenField = field.visibility === 'HD';

  const isDate = isDateField(field.dataType);
  const dateFormat = useMemo(
    () => (isDate ? getDateFormatFromField(field) : ''),
    [isDate, field],
  );

  const maxDate = useMemo(
    () => (isDate ? parseMaxDate(field.maxDate) : undefined),
    [isDate, field.maxDate],
  );

  const enumeratedValue = field.enumerated as any;
  const hasEnumeratedValues =
    field.enumeratedValues &&
    Array.isArray(field.enumeratedValues) &&
    field.enumeratedValues.length > 0;
  const hasEnumerated =
    enumeratedValue === true ||
    enumeratedValue === 'true' ||
    hasEnumeratedValues;
  const hasUrl = !!field.url?.length;

  const enumeratedOptions = hasEnumerated ? getEnumeratedOptions(field) : [];
  const {
    options: dynamicOptions,
    loading: optionsLoading,
    fetchData: dynamicFetchData,
  } = useDynamicFieldOptions({
    field,
    formValues: values,
    countryCode,
    currencyCode,
    deliveryOption,
    mtoType: field.mtoKey || '',
    usePagination: hasUrl && !hasEnumerated,
  });

  const options = hasEnumerated ? enumeratedOptions : dynamicOptions;
  const usePaginatedDropdown = hasUrl && !hasEnumerated && !!dynamicFetchData;
  const isFieldDisabled =
    disabled ||
    loading ||
    (hasEnumerated
      ? !options?.length
      : usePaginatedDropdown
        ? false
        : optionsLoading);
  const isSelectField = hasEnumerated || hasUrl;

  // Auto-select when there is exactly one option
  const hasAutoSelected = useRef(false);
  const prevOptionsKey = useRef('');

  const handleValueChange = useCallback((selected: string | any, data: any) => {
    formikHelpers.setValue(getValueFromSelected(selected), false);
    formikOptionsHelpers.setValue(data, false);
    formikHelpers.setTouched(true, false);
    formikHelpers.setError(undefined);
  }, [formikHelpers, formikOptionsHelpers]);

  const optionsKey = isSelectField && !usePaginatedDropdown && options?.length
    ? options.map((o: any) => o?.value ?? o).join(',')
    : '';

  useEffect(() => {
    if (!optionsKey) return;

    if (optionsKey !== prevOptionsKey.current) {
      prevOptionsKey.current = optionsKey;
      hasAutoSelected.current = false;
    }

    // Re-trigger auto-select if value was cleared externally (e.g. tab switch)
    if (options?.length === 1 && hasAutoSelected.current && !formikField.value) {
      hasAutoSelected.current = false;
    }

    if (options?.length !== 1 || hasAutoSelected.current) return;

    hasAutoSelected.current = true;
    const singleOption = options[0];
    const timer = setTimeout(() => {
      handleValueChange(singleOption?.value ?? singleOption, singleOption);
    }, 50);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optionsKey, formikField.value]);

  const label = getFieldLabel(field, fieldName, t);

  const handleDateChange = useCallback(
    (params: {startDateFormatted?: string}) => {
      const formatted = params.startDateFormatted || '';
      formikHelpers.setValue(formatted, true);
      formikHelpers.setTouched(true, true);
    },
    [formikHelpers],
  );

  const initialDate = useMemo(() => {
    if (!isDate || !formikField.value) return undefined;
    const parsed = new Date(formikField.value);
    return isNaN(parsed.getTime()) ? undefined : parsed;
  }, [isDate, formikField.value]);

  // Return early for hidden fields — placed after all hooks to keep hook count stable across renders.
  if (isHiddenField) {
    return <React.Fragment />;
  }

  if (isDate) {
    return (
      <View style={viewStyle.fieldContainer}>
        <CustomDatePicker
          label={label}
          mode={DatePickerMode.DAY_MONTH_YEAR}
          withRange={false}
          isHijri={false}
          format={dateFormat}
          initialDate={initialDate}
          initialEndDate={maxDate}
          onChange={handleDateChange}
          disabled={loading || disabled}
          parentError={formikMeta.touched && formikMeta.error ? formikMeta.error : undefined}
        />
      </View>
    );
  }

  if (isSelectField) {
    return (
      <View style={viewStyle.fieldContainer}>
        <DropDownListField
          options={usePaginatedDropdown ? [] : options || []}
          fetchData={usePaginatedDropdown ? dynamicFetchData : undefined}
          label={label}
          selectedValue={formikField.value || ''}
          modalTitle={label}
          disabled={isFieldDisabled}
          onValueChange={handleValueChange}
          valueKey="value"
          displayKey={findLabelKey(options?.[0] || {})}
          form={formikContext}
          field={formikField}
          inputHintKey={inputHintLabel}
          searchable={true}
          searchPlaceholderKey="transactions.search"
        />
      </View>
    );
  }

  return (
    <View style={viewStyle.fieldContainer}>
      <InputField
        value={formikField.value || ''}
        onTextChange={(text) => {
          formikHelpers.setValue(text, true);
          formikHelpers.setTouched(true, true);
        }}
        placeholder={label}
        keyboardType={getKeyboardType(field.dataType)}
        maxLength={
        !isNaN(Number(field.fieldMax)) ? Number(field.fieldMax) : undefined
        }
        disabled={loading || disabled}
        errorKey={formikMeta.error}
        form={formikContext}
        field={formikField}
        inputHintKey={inputHintLabel}
        showHintWithError
      />
    </View>
  );
};


export default RegularFieldItem;
