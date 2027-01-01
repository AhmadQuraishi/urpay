import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import DropDownListField, { IDropDownOption } from '../dropDownListField';
import InputField from '../../../atoms/inputField';
import SheetWithCountries from 'src/v2/components/templates/sheets/sheetWithCountries';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { Util } from 'src/util';

interface IPhoneNumberFieldProps {
  value?: string;
  onTextChange?: (value: string) => void;
  onCountryCodeChange?: (value: IDropDownOption) => void;
  disabled?: boolean;
  countryCodeOptions: IDropDownOption[];
  style?: StyleProp<ViewStyle>;
  placeholder?: string;
  valueKey?: string;
  codeRequired?: boolean;
  form?: any;
  field?: any;
  countryCodeFieldName?: string;
  disabledCountryCode?: boolean;
  withCountryCode?: boolean;
  useCountriesSheet?: boolean;
}

const PhoneNumberField: React.FC<IPhoneNumberFieldProps> = ({
  value: propValue,
  onTextChange,
  onCountryCodeChange,
  disabled = false,
  countryCodeOptions = [],
  style,
  placeholder = 'Enter Phone Number',
  valueKey = 'value',
  form,
  field,
  countryCodeFieldName,
  disabledCountryCode,
  withCountryCode = true,
  useCountriesSheet = false,
}) => {
  const viewStyle = useStyle(styles);
  const [selectedCountryCodeOption, setSelectedCountryCodeOption] = useState<
    IDropDownOption | undefined
  >();
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const countrySheetRef = useRef<BottomSheetRef>(null);

  const actualValue = field?.value || propValue || '';

  const countryCodeValue = useMemo(() => {
    if (form && countryCodeFieldName) {
      const formValue = form.values[countryCodeFieldName];
      return typeof formValue === 'string'
        ? formValue
        : formValue?.[valueKey] || '';
    }
    return selectedCountryCodeOption?.[valueKey] || '';
  }, [form, countryCodeFieldName, selectedCountryCodeOption, valueKey]);

  // Set initial country code or sync when form value changes
  useEffect(() => {
    if (countryCodeOptions.length > 0) {
      const matchingOption = countryCodeOptions.find(
        (option) => option[valueKey] === countryCodeValue
      );

      // Update selected option if form value changed externally
      if (countryCodeValue && matchingOption) {
        if (
          !selectedCountryCodeOption ||
          selectedCountryCodeOption[valueKey] !== countryCodeValue
        ) {
          setSelectedCountryCodeOption(matchingOption);
        }
      } else if (!selectedCountryCodeOption && !countryCodeValue) {
        // Set default if no value is set
        const defaultCountryCode = countryCodeOptions[0];
        setSelectedCountryCodeOption(defaultCountryCode);
        if (form && countryCodeFieldName && defaultCountryCode) {
          // Only set country code, don't touch phone number field
          form.setFieldValue(
            countryCodeFieldName,
            defaultCountryCode[valueKey]
          );
        }
      }
    }
  }, [
    countryCodeOptions,
    selectedCountryCodeOption,
    countryCodeValue,
    form,
    countryCodeFieldName,
    valueKey,
  ]);

  useEffect(() => {
    if (actualValue) {
      setPhoneNumber(actualValue);
    } else {
      setPhoneNumber('');
    }
  }, [actualValue]);

  const phoneFieldFormatter = useCallback(
    (text: string) => Util.Functions.ConvertArabicNumberToEnglish(text),
    []
  );

  const handlePhoneNumberChange = useCallback(
    (text: string) => {
      setPhoneNumber(text);

      if (form && field) {
        form.setFieldValue(field.name, text);
      }
      onTextChange?.(text);
    },
    [form, field, onTextChange]
  );

  const handleCountryCodeChange = useCallback(
    (selected: string | IDropDownOption) => {
      // Find the full option object if only value string is provided
      const option =
        typeof selected === 'string'
          ? countryCodeOptions.find((opt) => opt[valueKey] === selected) ||
          countryCodeOptions.find((opt) => opt.value === selected)
          : selected;



      if (option) {
        setSelectedCountryCodeOption(option);
        // Only update country code field, don't touch phone number field
        if (form && countryCodeFieldName) {
          form.setFieldValue(countryCodeFieldName, option[valueKey]);
        }

        onCountryCodeChange?.(option)
        // Don't update phone number field when country code changes
        // The phone number should remain unchanged
      }
    },
    [form, countryCodeFieldName, countryCodeOptions, valueKey]
  );

  const handleCountriesSheetOpen = useCallback(() => {
    if (!disabledCountryCode) {
      countrySheetRef.current?.open();
    }
  }, [disabledCountryCode]);

  const handleCountriesSheetClose = useCallback(() => {
  }, []);

  const handleCountrySelect = useCallback(
    (country: { code: string; name: string }) => {
      
      const option = countryCodeOptions.find(
        (opt) => opt[valueKey] === country.code || opt.value === country.code || opt.value === country.prefix
      );
        
      if (option) {
        handleCountryCodeChange(option);
      }
      countrySheetRef.current?.close();
    },
    [countryCodeOptions, handleCountryCodeChange, valueKey]
  );

  const countriesForSheet = useMemo(() => {
    return countryCodeOptions.map((opt) => ({
      code: String(opt[valueKey] || opt.value),
      name: typeof opt.label === 'string' ? opt.label : opt.label?.key || String(opt.value),
      icon: opt.flag,
    }));
  }, [countryCodeOptions, valueKey]);

  const preElement = useMemo(
    () => (
      <View style={viewStyle.countrySelectorContainer}>

        <DropDownListField
          label=""
          options={countryCodeOptions}
          selectedValue={selectedCountryCodeOption}
          onFieldPress={handleCountriesSheetOpen}
          disabled={disabledCountryCode}
          valueKey={valueKey}
          startIconName={selectedCountryCodeOption?.flag ? `flags#${selectedCountryCodeOption?.flag}` : undefined}
          isFlag= {true}
          modalTitle="Select Country Code"
        />

      </View>
    ),
    [
      viewStyle,
      countryCodeOptions,
      selectedCountryCodeOption,
      handleCountryCodeChange,
      handleCountriesSheetOpen,
      disabledCountryCode,
      valueKey,
      useCountriesSheet,
    ]
  );

  const errorKey = useMemo(() => {
    if (
      form &&
      field &&
      form.errors[field.name] &&
      (form.touched[field.name] || form.submitCount > 0)
    ) {
      return form.errors[field.name];
    }
    return '';
  }, [form, field]);

  const countryCodeErrorKey = useMemo(() => {
    if (
      form &&
      countryCodeFieldName &&
      form.errors[countryCodeFieldName] &&
      (form.touched[countryCodeFieldName] || form.submitCount > 0)
    ) {
      return form.errors[countryCodeFieldName];
    }
    return '';
  }, [form, countryCodeFieldName]);

  return (
    <View style={style}>
      <InputField
        value={phoneNumber}
        onTextChange={handlePhoneNumberChange}
        placeholder={placeholder}
        disabled={disabled}
        preElement={withCountryCode && preElement}
        errorKey={errorKey || countryCodeErrorKey}
        fieldFormatter={phoneFieldFormatter}
        onBlur={() => {
          if (form && field) {
            form.setFieldTouched(field.name, true);
          }
          if (form && countryCodeFieldName) {
            form.setFieldTouched(countryCodeFieldName, true);
          }
        }}
        keyboardType="phone-pad"
        form={form}
        field={field}
      />

      <SheetWithCountries
        ref={countrySheetRef}
        countries={countriesForSheet}
        onClose={handleCountriesSheetClose}
        onCountrySelect={handleCountrySelect}
      />
    </View>
  );
};

export default React.memo(PhoneNumberField);
