/**
 * Bank Field Organism Component
 * Handles bank reference code input, bank selection, and branch selection with mutual exclusivity
 * - If bank reference is entered: lookup bank/branch, auto-fill and disable bank/branch fields
 * - If bank is selected: auto-fill bank reference from branch selection, disable bank reference field
 */

import React, {useMemo} from 'react';
import {View, Text} from 'react-native';
import {IFormFieldProps} from 'src/v2/components/organisms/formBuilder/types';
import InputField from 'src/v2/components/atoms/inputField';
import DropDownListField from 'src/v2/components/organisms/form/dropDownListField';
import {useStyle} from 'src/Theme/useStyle';
import {t} from 'i18next';
import styles from './styles';
import {useBankFieldController} from './useBankFieldController';
import languageUtil from 'src/util/languageUtil';

interface IBankFieldProps {
  field: IFormFieldProps['field'];
  formValues?: Record<string, any>;
  disabled?: boolean;
  referenceCodeFieldName?: string;
  bankFieldName?: string;
  branchFieldName?: string;
  referenceCodeLookupApiUrl?: string;
  countryCode?: string;
  mtoType?: string;
  setFieldValue?: (fieldName: string, value: any) => void;
}

const BankField: React.FC<IBankFieldProps> = ({
  field,
  formValues: externalFormValues,
  disabled = false,
  setFieldValue: externalSetFieldValue,
  referenceCodeFieldName,
  bankFieldName,
  branchFieldName,
  referenceCodeLookupApiUrl,
  countryCode,
  mtoType,
}) => {
  const viewStyles = useStyle(styles);

  const {
    bankReferenceValue,
    bankValue,
    branchValue,
    bankOptions,
    branchOptions,
    isLoadingBankReference,
    isBankReferenceDisabled,
    isBankDisabled,
    isBranchDisabled,
    bankReferenceFieldConfig,
    bankFieldConfig,
    branchFieldConfig,
    handleBankReferenceChange,
    handleBankChange,
    handleBranchChange,
  } = useBankFieldController({
    field,
    formValues: externalFormValues,
    disabled,
    setFieldValue: externalSetFieldValue,
    referenceCodeFieldName,
    bankFieldName,
    branchFieldName,
    referenceCodeLookupApiUrl,
    countryCode,
    mtoType,
  });

  const bankOptionsTranslated = useMemo(() => {
    return bankOptions.map((opt) => ({
      label: languageUtil.translate(opt.label),
      value: opt.value,
    }));
  }, [bankOptions]);

  const branchOptionsTranslated = useMemo(() => {
    return branchOptions.map((opt) => ({
      label: languageUtil.translate(opt.label),
      value: opt.value,
    }));
  }, [branchOptions]);

  return (
    <View style={viewStyles.container}>
      {/* Bank Reference Code Input */}
      <View style={viewStyles.fieldContainer}>
        <InputField
          value={bankReferenceValue}
          onTextChange={handleBankReferenceChange}
          placeholder={bankReferenceFieldConfig.placeholder}
          disabled={isBankReferenceDisabled}
          maxLength={bankReferenceFieldConfig.maxLength || 11}
          inputHintKey={isLoadingBankReference ? 'Loading...' : undefined}
          form={undefined}
          field={undefined}
        />
      </View>

      {/* Bank Dropdown */}
      <View style={viewStyles.fieldContainer}>
        <DropDownListField
          label={bankFieldConfig.label}
          options={bankOptionsTranslated}
          selectedValue={bankValue}
          onValueChange={handleBankChange}
          disabled={isBankDisabled}
          modalTitle={bankFieldConfig.modalTitle}
          modalSubtitle={bankFieldConfig.modalSubtitle}
          valueKey="value"
        />
      </View>

      {/* Branch Dropdown */}
      {bankValue && (
        <View style={viewStyles.fieldContainer}>
          <DropDownListField
            label={branchFieldConfig.label}
            options={branchOptionsTranslated}
            selectedValue={branchValue}
            onValueChange={handleBranchChange}
            disabled={isBranchDisabled}
            modalTitle={branchFieldConfig.modalTitle || branchFieldConfig.label}
            modalSubtitle={branchFieldConfig.modalSubtitle}
            valueKey="value"
          />
        </View>
      )}
    </View>
  );
};

// Don't memoize BankField - it needs to re-render when field.bankField.options changes
export default BankField;
