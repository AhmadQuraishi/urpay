/**
 * Bank field: cascade dropdown (bank, city, branch, district)
 */

import React, {useMemo, useCallback} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useField, useFormikContext} from 'formik';
import DropDownListField from 'src/v2/components/organisms/form/dropDownListField';
import {useStyle} from 'src/Theme/useStyle';
import {useDynamicFieldOptions} from '../hooks/useDynamicFieldOptions';
import {
  getFieldLabel,
  getValueFromSelected,
  buildBankCascadeParams,
  getInputHintKey,
  getEnumeratedOptions,
} from '../utils';
import {styles} from '../styles';
import type {BankFieldItemProps} from '../types';
import {BANK_FIELD_KEYWORDS, BANK_EXTRA_FIELD_NAMES} from '../constants';
import {useBankExtraContext} from '../BankExtraContext';

const BankFieldItem: React.FC<BankFieldItemProps> = ({
  field,
  fieldIndex,
  allFields,
  countryCode,
  currencyCode,
  deliveryOption,
  disabled,
  setIsIFSCActive,
  isIfscBankLookupLoading,
}) => {
  const {t} = useTranslation();
  const viewStyle = useStyle(styles);
  const formikContext = useFormikContext<Record<string, any>>();
  const {values} = formikContext;
  const {extraDataByField} = useBankExtraContext();
  const fieldName = field.fieldName;
  const [formikField, , formikHelpers] = useField(fieldName);

  // Check if field has static enumerated values
  const hasEnumeratedValues =
    field.enumeratedValues &&
    Array.isArray(field.enumeratedValues) &&
    field.enumeratedValues.length > 0;

  // Augment formValues with bank cascade API params: bankId, cityId, branchId
  const formValuesWithCascadeParams = useMemo(
    () => ({
      ...values,
      ...buildBankCascadeParams(fieldIndex, allFields, values || {}),
    }),
    [values, fieldIndex, allFields]
  );

  const {fetchData: dynamicFetchData} = useDynamicFieldOptions({
    field,
    formValues: formValuesWithCascadeParams,
    countryCode,
    currencyCode,
    deliveryOption,
    mtoType: field.mtoKey || '',
    usePagination: !hasEnumeratedValues,
  });

  const allPreviousFieldsFilled = useMemo(() => {
    const bankFieldNames = Object.values(BANK_FIELD_KEYWORDS); // ['bankCode', 'BankCity', 'bankBranches', 'district']
    for (let i = 0; i < fieldIndex; i += 1) {
      const prevField = allFields[i];
      const prevName = prevField?.fieldName;

      if (!prevName || !bankFieldNames.includes(prevName)) continue;

      const prevValue = values?.[prevName];
      if (!prevValue || String(prevValue).trim() === '') return false;
    }
    return true;
  }, [fieldIndex, allFields, values]);

  const isFieldDisabled = !allPreviousFieldsFilled || !!disabled;
  const label = getFieldLabel(field, fieldName, t);

  // Prepare enumerated options if field has static values
  const enumeratedOptions = useMemo(
    () => (hasEnumeratedValues ? getEnumeratedOptions(field) : []),
    [field, hasEnumeratedValues]
  );
  const shouldUseStaticOptions = hasEnumeratedValues;

  const handleValueChange = useCallback(
    (selected: string | any) => {
      setIsIFSCActive(false);

      // If any bank dropdown except the last one (branchCode) changes,
      // clear all searchable extra fields (IFSC, BANK_ROUTING_NUMBER) if they exist.

      if (fieldName !== BANK_FIELD_KEYWORDS.branchCode) {
        const selectedValue = getValueFromSelected(selected);
        formikHelpers.setValue(selectedValue, false);
        formikHelpers.setTouched(true, false);
        formikHelpers.setError(undefined);
        formikContext.setFieldValue(BANK_EXTRA_FIELD_NAMES.IFSC, '', false);
        formikContext.setFieldValue(
          BANK_EXTRA_FIELD_NAMES.BANK_ROUTING_NUMBER,
          '',
          false
        );
        return;
      }

      if (
        fieldName === BANK_FIELD_KEYWORDS.branchCode &&
        selected &&
        typeof selected === 'object'
      ) {
        formikHelpers.setValue(selected?.branchCode, false);
        const branchCode = (selected as any).branchCode;
        const routingCode = (selected as any).routingCode;

        if (branchCode) {
          formikContext.setFieldValue(
            BANK_EXTRA_FIELD_NAMES.BANK_ROUTING_NUMBER,
            String(branchCode),
            true
          );
        }

        if (routingCode) {
          formikContext.setFieldValue(
            BANK_EXTRA_FIELD_NAMES.IFSC,
            String(routingCode),
            true
          );
        }
        formikHelpers.setTouched(true, false);
        formikHelpers.setError(undefined);
      }
    },
    [formikHelpers, formikContext, fieldName, setIsIFSCActive]
  );

  return (
    <View style={viewStyle.fieldContainer}>
      <DropDownListField
        skeleton={isIfscBankLookupLoading}
        options={shouldUseStaticOptions ? enumeratedOptions : []}
        fetchData={!shouldUseStaticOptions ? dynamicFetchData : undefined}
        label={label}
        selectedValue={extraDataByField[fieldName] || formikField.value || ''}
        modalTitle={label}
        disabled={isFieldDisabled}
        onValueChange={handleValueChange}
        valueKey={
          fieldName === BANK_FIELD_KEYWORDS.branchCode ? 'metaData' : 'value'
        }
        form={formikContext}
        field={undefined}
        inputHintKey={getInputHintKey(field?.exampleFormat)}
      />
    </View>
  );
};

export default BankFieldItem;
