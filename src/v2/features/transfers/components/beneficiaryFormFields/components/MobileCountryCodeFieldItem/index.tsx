/**
 * Combined Mobile Country Code + Wallet Number field.
 * Renders the country code as an inline dropdown (row) or plain input (column).
 */

import React, { useMemo } from 'react';
import { View } from 'react-native';
import InputField from 'src/v2/components/atoms/inputField';
import DropDownListField from 'src/v2/components/organisms/form/dropDownListField';
import { useStyle } from 'src/Theme/useStyle';
import { useController } from './useController';
import styles from './styles';
import type { MobileCountryCodeFieldItemProps } from '../../types';

const MobileCountryCodeFieldItem: React.FC<MobileCountryCodeFieldItemProps> = (props) => {
  const viewStyle = useStyle(styles);
  const {
    formikContext,
    ccIsDropdown,
    ccLabel,
    ccUsePaginated,
    ccFormikField,
    ccOptionsLoading,
    ccDynamicFetchData,
    inlineCcOptions,
    flagIconName,
    handleCountryCodeChange,
    handleCcTextChange,
    wnFormikField,
    wnFormikMeta,
    wnLabel,
    wnKeyboardType,
    wnMaxLength,
    wnInputHintKey,
    handleWnTextChange,
    loading,
    disabled,
  } = useController(props);

  const preElement = useMemo(
    () =>
      ccIsDropdown ? (
        <View style={viewStyle.countryCodeContainer}>
          <DropDownListField
            options={ccUsePaginated ? [] : inlineCcOptions}
            fetchData={ccUsePaginated ? ccDynamicFetchData : undefined}
            label=""
            selectedValue={inlineCcOptions?.length === 1 ? inlineCcOptions[0].value : ccFormikField.value || ''}
            modalTitle={ccLabel}
            disabled={disabled || loading || ccOptionsLoading || (!ccUsePaginated && inlineCcOptions?.length < 2)}
            onValueChange={handleCountryCodeChange}
            valueKey="value"
            displayKey="displayCode"
            form={formikContext}
            field={ccFormikField}
            startIconName={flagIconName}
          />
        </View>
      ) : null,
    [
      ccIsDropdown,
      viewStyle.countryCodeContainer,
      ccUsePaginated,
      inlineCcOptions,
      ccDynamicFetchData,
      ccLabel,
      ccFormikField,
      disabled,
      loading,
      ccOptionsLoading,
      handleCountryCodeChange,
      formikContext,
      flagIconName,
    ],
  );

  // Column layout: plain input for country code above phone input
  if (!ccIsDropdown) {
    return (
      <View style={viewStyle.fieldContainer}>
        <View style={viewStyle.columnContainer}>
          <InputField
            value={ccFormikField.value || ''}
            onTextChange={handleCcTextChange}
            placeholder={ccLabel}
            keyboardType="phone-pad"
            disabled={loading || disabled}
            form={formikContext}
            field={ccFormikField}
          />
          <InputField
            value={wnFormikField.value || ''}
            onTextChange={handleWnTextChange}
            placeholder={wnLabel}
            keyboardType={wnKeyboardType}
            maxLength={wnMaxLength}
            disabled={loading || disabled}
            errorKey={wnFormikMeta.error}
            form={formikContext}
            field={wnFormikField}
          // inputHintKey={wnInputHintKey}
          />
        </View>
      </View>
    );
  }

  // Row layout: dropdown country code beside phone input
  return (
    <View style={viewStyle.fieldContainer}>
      <View style={viewStyle.rowContainer}>
        {preElement}
        <View style={viewStyle.phoneInputContainer}>
          <InputField
            value={wnFormikField.value || ''}
            onTextChange={handleWnTextChange}
            placeholder={wnLabel}
            keyboardType={wnKeyboardType}
            maxLength={wnMaxLength}
            disabled={loading || disabled}
            errorKey={wnFormikMeta.error}
            form={formikContext}
            field={wnFormikField}
          // inputHintKey={wnInputHintKey}
          />
        </View>
      </View>
    </View>
  );
};

export default React.memo(MobileCountryCodeFieldItem);
