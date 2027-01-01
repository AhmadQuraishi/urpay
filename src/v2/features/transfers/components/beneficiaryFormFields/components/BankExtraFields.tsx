import React from 'react';
import {View} from 'react-native';
import {useField, useFormikContext} from 'formik';
import {useTranslation} from 'react-i18next';
import InputField from 'src/v2/components/atoms/inputField';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from '../styles';
import type {BeneficiaryField} from '../types';
import {getFieldLabel, getKeyboardType, getInputHintKey} from '../utils';
import {useBankExtraFieldSearch} from '../hooks/useBankExtraFieldSearch';
import {useBankExtraContext} from '../BankExtraContext';
import {BANK_FIELD_KEYWORDS} from '../constants';

interface BankExtraFieldsProps {
  fields: BeneficiaryField[];
  countryCode?: string;
  currencyCode?: string;
  deliveryOption?: string;
  disabledExtraFieldNames?: string[];
  onSearchResult?: (success: boolean) => void;
  setIsIFSCActive: (active: boolean) => void;
  setIsIfscBankLookupLoading: (loading: boolean) => void;
}

const BankExtraFields: React.FC<BankExtraFieldsProps> = ({
  fields,
  countryCode,
  currencyCode,
  deliveryOption,
  disabledExtraFieldNames = [],
  onSearchResult,
  setIsIFSCActive,
  setIsIfscBankLookupLoading,
}) => {
  const {t} = useTranslation();
  const viewStyle = useStyle(styles);
  const formikContext = useFormikContext<Record<string, any>>();
  const {setExtraDataForField} = useBankExtraContext();

  if (!fields || fields.length === 0) {
    return null;
  }

  return (
    <>
      {fields
        .filter(
          (field) =>
            typeof field.url === 'string' && field.url.trim().length > 0
        )
        .map((field) => {
          const fieldName = field.fieldName;
          const [formikField, formikMeta, formikHelpers] = useField(fieldName);
          const label = getFieldLabel(field, fieldName, t);
          const {triggerSearch, cancelSearch} = useBankExtraFieldSearch({
            field,
            countryCode,
            currencyCode,
            deliveryOption,
            setIsIFSCActive,
            setIsIfscBankLookupLoading,
          });

          return (
            <View key={fieldName} style={viewStyle.fieldContainer}>
              <InputField
                value={formikField.value || ''}
                onTextChange={(text) => {
                  formikHelpers.setValue(text, true);
                  formikHelpers.setTouched(true, true);
                  if (field.url) {
                    const trimmed = (text || '').trim();
                    if (!trimmed) {
                      cancelSearch();
                      setIsIfscBankLookupLoading(false);
                      setIsIFSCActive(false);
                      onSearchResult?.(false);
                      setExtraDataForField(field.fieldName, undefined);
                      for (const cascadeName of Object.values(
                        BANK_FIELD_KEYWORDS
                      )) {
                        setExtraDataForField(cascadeName, undefined);
                        formikContext.setFieldValue(cascadeName, '', false);
                        formikContext.setFieldError(cascadeName, undefined);
                      }
                    } else {
                      triggerSearch();
                      onSearchResult?.(true);
                    }
                  }
                }}
                placeholder={label}
                keyboardType={getKeyboardType(field.dataType)}
                maxLength={
                  typeof field.fieldMax === 'number'
                    ? field.fieldMax
                    : undefined
                }
                disabled={disabledExtraFieldNames.includes(fieldName)}
                errorKey={formikMeta.error}
                form={formikContext}
                field={formikField}
                inputHintKey={getInputHintKey(field?.exampleFormat)}
                showHintWithError
              />
            </View>
          );
        })}
    </>
  );
};

export default BankExtraFields;
