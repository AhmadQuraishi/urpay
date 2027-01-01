import React, { memo, useState, useCallback, useMemo, useRef } from 'react';
import {
  View,
  ViewStyle,
  FlatList,
  Pressable,
} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Text from 'src/v2/components/atoms/text';
import { useTheme } from 'src/Theme/useTheme';
import InputField, { InputFieldRef } from '../../../atoms/inputField';
import { t } from 'i18next';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import DropdownSheet, {
  IDropdownSheetProps,
} from 'src/v2/components/templates/sheets/dropdownSheet';
import type {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import { BottomSheetRef } from '../../bottomSheet';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import { IScreenFooterProps } from 'src/v2/components/molecules/screenFooter';

export interface IDropDownOption {
  label: LabelTranslationType;
  value: string;
  icon?: string;
  [key: string]: any;
}

interface IDropDownListFieldProps {
  label?: LabelTranslationType;
  options: IDropDownOption[];
  /** Optional: for paginated dropdowns. When provided, used instead of options for fetching. */
  fetchData?: (
    request: ListViewRequest
  ) => Promise<ListViewResponse<IDropDownOption>>;
  style?: ViewStyle;
  disabled?: boolean;
  selectedValue?: IDropDownOption | string;
  onValueChange?: (selectedValue: any, data: IDropDownOption) => void;
  validateMessage?: string;
  inputHintKey?: LabelTranslationType;
  valueKey: string;
  displayKey?: string;
  successMessage?: string;
  modalTitle?: LabelTranslationType;
  modalSubtitle?: LabelTranslationType;
  startIconName?: string;
  isFlag?: boolean;
  renderModalContent?: (data: {
    options: IDropDownOption[];
    onClose: () => void;
    onSelect: (selected: IDropDownOption) => void;
  }) => React.ReactNode;
  renderOption?: (
    option: IDropDownOption,
    selected: boolean,
    onSelect: (selected: IDropDownOption) => void
  ) => React.ReactElement | null;
  renderSelected?: (
    selected: IDropDownOption | undefined,
    open: () => void
  ) => React.ReactNode;
  footerChildren?: IDropdownSheetProps['footerChildren'];
  form?: any;
  field?: any;
  onFieldPress?: () => void;
  skeleton?: boolean;
  /** When true, shows a search bar in the dropdown sheet */
  searchable?: boolean;
  /** Optional placeholder shown in the dropdown search bar */
  searchPlaceholderKey?: string;
}

const DropDownListField: React.FC<IDropDownListFieldProps> = ({
  label,
  options,
  fetchData,
  style,
  disabled = false,
  selectedValue,
  onValueChange,
  validateMessage,
  inputHintKey,
  valueKey,
  successMessage,
  startIconName,
  modalTitle = { key: 'Telecom.Options.Section' },
  modalSubtitle = { key: 'Telecom.Options.Section' },
  renderModalContent,
  renderOption,
  renderSelected,
  footerChildren,
  form,
  field,
  isFlag = false,
  onFieldPress,
  skeleton = false,
  displayKey,
  searchable = false,
  searchPlaceholderKey,
}) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const inputRef = useRef<InputFieldRef>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  // When using fetchData we have no options list; keep last selected option (same structure as fetchData returns) for display
  const lastSelectedOptionRef = useRef<IDropDownOption | null>(null);

  const actualValue = selectedValue || field?.value;

  const dropdownSheetRef = useRef<BottomSheetRef>(null);
  const isClosingRef = useRef(false);

  const showDropdownSheet = useCallback(() => {
    isClosingRef.current = false;
    dropdownSheetRef.current?.open();
  }, []);

  const closeDropdownSheet = useCallback(() => {
    if (isClosingRef.current) {
      return;
    }
    isClosingRef.current = true;
    setShowPicker(false);
    dropdownSheetRef.current?.close();

    // Defer blur to avoid Formik validation race condition where synchronous setFieldTouched
    // runs validation against the previous empty value before setFieldValue completes
    setTimeout(() => {
      inputRef.current?.blur();
    }, 100);
  }, []);

  const openPicker = useCallback(() => {
    if (disabled) {
      return;
    }
    // If custom field press handler is provided, use it instead of showing default sheet
    if (onFieldPress) {
      onFieldPress();
      return;
    }
    setIsFocused(true);
    setShowPicker(true);
    showDropdownSheet();
    if (form && field) {
      form.setFieldTouched(field.name, true);
    }
  }, [disabled, form, field, showDropdownSheet, onFieldPress]);

  const handleSelect = useCallback(
    (selected: IDropDownOption | undefined) => {
      if (!selected) {
        return;
      }
      if (fetchData) {
        lastSelectedOptionRef.current = selected;
      }
      if (form && field) {
        form.setFieldValue(
          field.name,
          valueKey ? selected[valueKey] : selected.value
        );
      }
      onValueChange?.(valueKey ? selected[valueKey] : selected.value, selected);
      closeDropdownSheet();
    },
    [onValueChange, closeDropdownSheet, form, field, valueKey, fetchData]
  );

  const handleTextChange = useCallback(
    (text: string) => {
      const matchedOption = options.find((option) =>
        typeof option[valueKey] === 'string'
          ? String(option[valueKey]) === text
          : option[valueKey] === text
      );
      if (matchedOption) {
        if (form && field) {
          form.setFieldValue(field.name, matchedOption[valueKey]);
        }

        onValueChange?.(matchedOption[valueKey], matchedOption);
      }
    },
    [form, field, options, valueKey, onValueChange]
  );

  const defaultModalContent = useCallback(
    ({
      options,
      onClose,
      onSelect,
    }: {
      options: IDropDownOption[];
      onClose: () => void;
      onSelect: (selected: IDropDownOption) => void;
    }) => (
      <View style={viewStyle.modalContent}>
        <View style={viewStyle.modalHeader}>
          <Text style={viewStyle.modalTitle} label={modalTitle} />
        </View>
        <FlatList
          data={options}
          keyExtractor={(item, index) => item[valueKey] || String(index)}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => onSelect(item)}
              style={viewStyle.itemContainer}>
              <Text
                style={viewStyle.optionText}
                label={item.label || String(item[valueKey])}
              />
            </TouchableOpacity>
          )}
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={true}
        />
      </View>
    ),
    [viewStyle, modalTitle, valueKey]
  );

  const renderPickerModal = useMemo(() => {
    return (
      <DropdownSheet
        ref={dropdownSheetRef}
        title={modalTitle}
        onClose={closeDropdownSheet}
        subtitle={modalSubtitle}
        options={fetchData ? [] : options}
        fetchData={fetchData}
        selected={
          typeof selectedValue === 'string'
            ? { value: selectedValue, label: selectedValue }
            : selectedValue || undefined
        }
        onOptionSelect={(option) => handleSelect(option)}
        renderOption={renderOption}
        footerChildren={footerChildren}
        searchProps={
          searchable
            ? { placeholderKey: searchPlaceholderKey || 'transactions.search' }
            : undefined
        }
      />
    );
  }, [
    showPicker,
    renderModalContent,
    defaultModalContent,
    options,
    fetchData,
    closeDropdownSheet,
    handleSelect,
    viewStyle,
    footerChildren,
    searchable,
    searchPlaceholderKey,
  ]);

  const selectedOption: IDropDownOption | undefined = useMemo(() => {
    if (!actualValue) return undefined;
    if (actualValue && typeof actualValue === 'object') {
      return actualValue as IDropDownOption;
    }
    // Same as options path: find in list. With fetchData, options is [] so use last selected (same structure as fetchData returns)
    const optionsForLookup =
      options.length > 0
        ? options
        : lastSelectedOptionRef.current
          ? [lastSelectedOptionRef.current]
          : [];
    return optionsForLookup.find((o) => o.value === actualValue);
  }, [actualValue, options]);

  const displayValue = useMemo(() => {
    if (!actualValue) {
      return '';
    }

    const matchedOption = selectedOption;
    if (isFlag === true) {
      return matchedOption?.value ?? String(actualValue);
    }

    if (displayKey) {
      return matchedOption?.[displayKey] ?? String(actualValue);
    }



    // Always display the label for user-friendly display
    // valueKey is only used for form value storage, not display
    // When option not in list (e.g. paginated), fall back to raw value
    return matchedOption
      ? typeof matchedOption.label === 'string'
        ? matchedOption.label
        : matchedOption.label?.key
          ? t(matchedOption.label.key)
          : String(matchedOption.value || '')
      : String(actualValue);
  }, [actualValue, selectedOption]);

  // Hide arrow if disabled or only one option (or when using fetchData - assume multiple)
  const shouldShowArrow = !disabled && (fetchData ? true : options.length > 1);

  return (
    <View style={style}>
      {renderSelected && selectedValue ? (
        <Card onPress={openPicker} style={viewStyle.selectedContainer}>
          {/* Keep the input label above the custom selected UI to match design */}
          {!!label && (
            <Text
              textSize="S"
              color={AppStylesV2.content_paragraph}
              label={typeof label === 'string' ? label : { key: label.key }}
            />
          )}
          <View style={viewStyle.selectedContent}>
            {renderSelected(selectedOption, openPicker)}
            {shouldShowArrow && (
              <Icon
                name={'ArrowRight'}
                width={16}
                height={16}
                fill={AppStylesV2.primary}
              />
            )}
          </View>
        </Card>
      ) : (
        <TouchableOpacity onPress={openPicker} disabled={disabled}>
          <InputField
            ref={inputRef}
            placeholder={label}
            value={displayValue}
            startIconName={startIconName}
            onTextChange={handleTextChange}
            disabled={disabled}
            editable={false}
            onFocus={openPicker}
            onBlur={() => setIsFocused(false)}
            errorKey={validateMessage}
            successKey={successMessage}
            inputHintKey={inputHintKey}
            endIconName={shouldShowArrow ? 'ArrowRight' : undefined}
            // inputStyle={!shouldShowArrow ? viewStyle.centeredInput : isFlag ? {
            // } : undefined}
            skeleton={skeleton}
            form={form}
            field={field}
            onEndIconPress={openPicker}
            onFieldPress={openPicker}
            pointerEvents="none"
          />
        </TouchableOpacity>
      )}
      {renderPickerModal}
    </View>
  );
};


export default memo(DropDownListField);
