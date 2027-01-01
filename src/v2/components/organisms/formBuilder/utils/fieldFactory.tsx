import React from 'react';
import { View, StyleSheet } from 'react-native';
import { IFormFieldProps } from '../types';
import { FIELD_TYPES } from '../constants';
import { RadioGroup } from '../../radioGroup';
import SwitchGroup from '../../../molecules/switchGroup';
import DropDownListField, { IDropDownOption } from '../../form/dropDownListField';
import DatePickerField from '../../form/datePickerField';
import PhoneNumberField from '../../form/phoneNumberField';
import InputField from '../../../atoms/inputField';
import CheckBoxCellGroup from '../../../organisms/checkBoxCellGroup';
import ChipsFilterGroup from '../../../molecules/chipsFilterGroup';
import { DatePickerMode } from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/enum';
import { Field } from 'formik';
import TimePickerField from 'src/v2/components/organisms/form/timePickerField';
import CreditCardField from '../../form/creditCardField';
import BankField from '../../../organisms/bankField';
import { parseRequestUrl } from 'src/v2/features/transfers/business/utils/requestUrlParser';
import { Util } from 'urpay/utils';

/**
 * Stable top-level component for select fields.
 * CRITICAL: This MUST be defined outside the class/method to maintain a stable
 * component reference. Defining wrapper components inline (inside render methods
 * or factory functions) creates a new function reference on each call, which React
 * treats as a completely different component type → unmount old + mount new → loss
 * of state, animations replaying, focus loss, etc.
 */
const SelectFieldWrapper = React.memo(({ form: _form, field: _field, ...restProps }: any) => {
  return (
    <DropDownListField
      {...restProps}
      form={undefined}
      field={undefined}
    />
  );
});

export class FieldFactory {
  static createField(props: IFormFieldProps): React.ReactElement {
    const { field } = props;

    switch (field.type) {
      case FIELD_TYPES.RADIO:
        return this.createRadioField(props);

      case FIELD_TYPES.SWITCH:
        return this.createSwitchField(props);

      case FIELD_TYPES.SELECT:
        return this.createSelectField(props);

      case FIELD_TYPES.DATE:
        return this.createDateField(props);

      case FIELD_TYPES.DATETIME:
        return this.createDateField(props);

      case FIELD_TYPES.TIME:
        return this.createTimeField(props);

      case FIELD_TYPES.DATE_RANGE:
        return this.createDateRangeField(props);

      case FIELD_TYPES.CHIPS:
        return this.createChipsField(props);

      case FIELD_TYPES.CHECKBOX:
        return this.createCheckboxField(props);

      case FIELD_TYPES.TEXT:
      case FIELD_TYPES.NUMBER:
      case FIELD_TYPES.EMAIL:
      case FIELD_TYPES.PASSWORD:
        return this.createTextInputField(props);

      case FIELD_TYPES.CREDIT_CARD:
        return this.createCreditCardField(props);

      case FIELD_TYPES.PHONE:
        return this.createPhoneNumberField(props);

      case FIELD_TYPES.TEXTAREA:
        return this.createTextAreaField(props);

      case FIELD_TYPES.BANK:
        return this.createBankField(props);

      default:
        return this.createTextInputField(props);
    }
  }

  private static createRadioField(props: IFormFieldProps): React.ReactElement {
    const { field, value, onChange, disabled } = props;

    const radioOptions = field.options?.map((option) => ({
      value: option.value,
      label: option.label,
      disabled: disabled || false,
    }));

    return (
      <RadioGroup
        options={radioOptions ?? []}
        value={value}
        onValueChange={onChange}
        size="medium"
        withRadius={true}
        withBorder={true}
      />
    );
  }

  private static createCreditCardField(
    props: IFormFieldProps
  ): React.ReactElement {
    const { field, value, onChange, disabled } = props;

    return (
      <Field
        name={field.name}
        component={CreditCardField}
        value={value}
        onTextChange={onChange}
        disabled={disabled || false}
        placeholder={field.placeholder || field.label || ''}
      />
    );
  }

  private static createSwitchField(props: IFormFieldProps): React.ReactElement {
    const { field, value, onChange, disabled } = props;

    const switchOptions = field.options?.map((option) => ({
      value: option.value,
      label: option.label,
      subLabel: option.subLabel,
      disabled: disabled || false,
    }));

    const handleSwitchValuesChange = (
      switchValues: Record<string, boolean>
    ) => {
      // For single switch, we want to toggle the boolean value
      if (field.options && field.options.length === 1) {
        const switchValue = switchValues[field.options[0].value];
        onChange(switchValue);
        // Trigger onBlur to mark field as touched for validation
        if (props.onBlur) {
          props.onBlur();
        }
        return;
      }

      // For multiple switches, we want to collect all selected values
      const selectedValues = Object.entries(switchValues)
        .filter(([_, isSelected]) => isSelected)
        .map(([key, _]) => key);

      onChange(selectedValues);
      // Trigger onBlur to mark field as touched for validation
      if (props.onBlur) {
        props.onBlur();
      }
    };

    const getSwitchValues = (): Record<string, boolean> => {
      // Handle single switch case
      if (field.options && field.options.length === 1) {
        const singleValue = typeof value === 'boolean' ? value : Boolean(value);
        const result = { [field.options[0].value]: singleValue };
        return result;
      }

      // Handle multiple switches case
      if (Array.isArray(value)) {
        // Convert array of selected values to switch state
        const result = field.options!.reduce(
          (acc, option) => ({
            ...acc,
            [option.value]: value.includes(option.value),
          }),
          {}
        );
        return result;
      }

      // If value is not an array, treat as single selection
      if (value) {
        const result = { [value]: true };
        return result;
      }

      // Default: all switches off
      const result = field.options!.reduce(
        (acc, option) => ({
          ...acc,
          [option.value]: false,
        }),
        {}
      );
      return result;
    };
    console.log('switchOptions --0-0--', switchOptions);
    const switchValues = getSwitchValues();
    return (
      <SwitchGroup
        options={switchOptions ?? []}
        values={switchValues}
        onValuesChange={handleSwitchValuesChange}
        switchPosition={field.align}
        size="medium"
      />
    );
  }

  private static createSelectField(props: IFormFieldProps): React.ReactElement {
    const { field, value, onChange, disabled } = props;

    const selectOptions =
      field.options?.map((e) => ({
        label: e.label,
        value: e.value.toString(),
      })) || [];

    const handleValueChange = (selected: any) => {
      if (onChange) {
        onChange(selected?.value || selected);
      }
    };

    // Uses the stable top-level SelectFieldWrapper component.
    // All dynamic data is passed as props so the component reference never changes.
    return (
      <Field
        name={field.name}
        component={SelectFieldWrapper}
        options={selectOptions}
        label={field.label}
        selectedValue={value || ''}
        modalSubtitle={field.modalSubtitle || ''}
        placeholder={field.placeholder || field.label || ''}
        modalTitle={field.modalTitle || ''}
        disabled={disabled || false}
        onValueChange={handleValueChange}
      />
    );
  }

  private static createTimeField(props: IFormFieldProps): React.ReactElement {
    const { field, value, disabled } = props;

    return (
      <Field
        name={field.name}
        component={TimePickerField}
        disabled={disabled || false}
        initialDate={value}
        label={field.label}
      />
    );
  }

  private static createDateField(props: IFormFieldProps): React.ReactElement {
    const { field, value, disabled } = props;

    // Process date validation rules to set maxAllowed and minAllowed
    const getDateConstraints = () => {
      let maxAllowed: Date | undefined;
      let minAllowed: Date | undefined;

      if (field.validation) {
        field.validation.forEach((rule) => {
          if (rule.type === 'maxDate') {
            if (
              rule.value &&
              typeof rule.value === 'object' &&
              typeof rule.value.getTime === 'function'
            ) {
              try {
                const dateValue = new Date(rule.value);
                if (!isNaN(dateValue.getTime())) {
                  maxAllowed = dateValue;
                }
              } catch (error) {
                console.log('Invalid maxDate value:', rule.value);
              }
            }
          } else if (rule.type === 'minDate') {
            if (
              rule.value &&
              typeof rule.value === 'object' &&
              typeof rule.value.getTime === 'function'
            ) {
              try {
                const dateValue = new Date(rule.value);
                if (!isNaN(dateValue.getTime())) {
                  minAllowed = dateValue;
                }
              } catch (error) {
                console.log('Invalid minDate value:', rule.value);
              }
            }
          }
        });
      }

      return { maxAllowed, minAllowed };
    };

    const { maxAllowed, minAllowed } = getDateConstraints();

    return (
      <Field
        name={field.name}
        component={DatePickerField}
        isHijri={field.isHijri}
        label={field.label || field.placeholder || ''}
        placeholder={field.placeholder || field.label || ''}
        mode={field.mode || DatePickerMode.DAY_MONTH_YEAR}
        format={field.format}
        disabled={disabled || false}
        initialStartDate={minAllowed}
        initialEndDate={maxAllowed}
      />
    );
  }

  private static createDateRangeField(
    props: IFormFieldProps
  ): React.ReactElement {
    const { field, value, error } = props;

    const isHorizontal = field.layout === 'horizontal';

    const combinedStyle = React.useMemo(
      () => [
        styles.dateRangeContainer,
        isHorizontal ? styles.dateRangeHorizontal : styles.dateRangeVertical,
      ],
      [isHorizontal]
    );

    const combinedDateFieldStyle = React.useMemo(
      () => [
        styles.dateFieldContainer,
        isHorizontal ? styles.dateFieldHorizontal : styles.dateFieldVertical,
      ],
      [isHorizontal]
    );

    // Get date constraints for validation
    const getDateConstraints = () => {
      let maxAllowed: Date | undefined;
      let minAllowed: Date | undefined;

      if (field.validation) {
        field.validation.forEach((rule) => {
          if (rule.type === 'maxDate') {
            if (
              rule.value &&
              typeof rule.value === 'object' &&
              typeof rule.value.getTime === 'function'
            ) {
              try {
                const dateValue = new Date(rule.value);
                if (!isNaN(dateValue.getTime())) {
                  maxAllowed = dateValue;
                }
              } catch (error) {
                console.log('Invalid maxDate value:', rule.value);
              }
            }
          } else if (rule.type === 'minDate') {
            if (
              rule.value &&
              typeof rule.value === 'object' &&
              typeof rule.value.getTime === 'function'
            ) {
              try {
                const dateValue = new Date(rule.value);
                if (!isNaN(dateValue.getTime())) {
                  minAllowed = dateValue;
                }
              } catch (error) {
                console.log('Invalid minDate value:', rule.value);
              }
            }
          }
        });
      }

      return { maxAllowed, minAllowed };
    };

    const { maxAllowed, minAllowed } = getDateConstraints();
    return (
      <View style={combinedStyle}>
        <View style={combinedDateFieldStyle}>
          <Field
            label={field.labels?.[0] || ''}
            placeholder={field.labels?.[0] || ''}
            name={`${field.name}.startDate`}
            component={DatePickerField}
            isHijri={field.isHijri}
            mode={field.mode || DatePickerMode.DAY_MONTH_YEAR}
            format={field.format}
            parentError={error}
            initialDate={value?.startDate}
            initialStartDate={minAllowed}
            initialEndDate={maxAllowed}
          />
        </View>

        <View
          style={[
            styles.dateFieldContainer,
            isHorizontal
              ? styles.dateFieldHorizontal
              : styles.dateFieldVertical,
          ]}>
          <Field
            label={field.labels?.[1] || ''}
            placeholder={field.labels?.[1] || ''}
            parentError={error}
            name={`${field.name}.endDate`}
            component={DatePickerField}
            value={value?.endDate}
            isHijri={field.isHijri}
            initialDate={value?.endDate}
            mode={field.mode || DatePickerMode.DAY_MONTH_YEAR}
            format={field.format}
            initialStartDate={minAllowed}
            initialEndDate={maxAllowed}
          />
        </View>
      </View>
    );
  }

  private static createChipsField(props: IFormFieldProps): React.ReactElement {
    const { field, value, onChange } = props;

    // Convert field options to ChipsFilterGroup format
    const chipsList =
      field.options?.map((option) => ({
        label: option.label,
        value: option.value,
      })) || [];

    // Determine initial selection based on current value
    const getInitialSelection = () => {
      if (field.multiple === true) {
        // For multiple selection, return array of selected indexes
        if (Array.isArray(value) && value.length > 0 && field.options) {
          return field.options
            .map((option, index) => (value.includes(option.value) ? index : -1))
            .filter((index) => index !== -1);
        }
        return [];
      } else {
        // For single selection, return single index
        if (value && field.options) {
          const index = field.options.findIndex(
            (option) => option.value === value
          );
          return index !== -1 ? [index] : [];
        }
        return [];
      }
    };

    // Handle selection change from ChipsFilterGroup
    const handleSelectionChange = (
      selectedIndexes: number[],
      selectedValues: any[]
    ) => {
      if (field.multiple === true) {
        // For multiple selection, return array of selected values
        onChange(selectedValues);
      } else {
        // For single selection, return single value or null
        const selectedValue =
          selectedValues.length > 0 ? selectedValues[0] : null;
        onChange(selectedValue);
      }
    };

    return (
      <ChipsFilterGroup
        chipsList={chipsList}
        layout={field.layout || 'wrap'}
        initialSelected={getInitialSelection()}
        allowMultipleSelection={field.multiple === true}
        onSelectionChange={handleSelectionChange}
      />
    );
  }

  private static createCheckboxField(
    props: IFormFieldProps
  ): React.ReactElement {
    const { field, value, onChange } = props;

    // Convert field options to CheckBoxCellGroup format
    const checkboxData = field.options?.map((option, index) => ({
      id: option.value.toString(),
      label: option.label,
    }));

    // Handle selection change
    const handleSelectionChange = (selectedItems: any[]) => {
      if (field.multiple === true) {
        // For multiple selection, return array of selected values
        const selectedValues = selectedItems.map((item) => item.id);
        onChange(selectedValues);
      } else {
        // For single selection, return the selected value or null
        const selectedValue =
          selectedItems.length > 0 ? selectedItems[0].id : null;
        onChange(selectedValue);
      }
    };

    // Get currently selected items based on the current value
    const selectedValues = Array.isArray(value) ? value : [value];

    return (
      <CheckBoxCellGroup
        data={checkboxData ?? []}
        onSelectionChange={handleSelectionChange}
        initialSelected={selectedValues}
        showSelectAll={field.multiple === true}
      />
    );
  }

  private static createTextInputField(
    props: IFormFieldProps
  ): React.ReactElement {
    const {
      field,
      value,
      onChange,
      onBlur,
      disabled,
      error,
      touched,
      resolvedHelpText,
    } = props;

    const handleChangeText = (text: string) => {
      onChange(
        field.type === FIELD_TYPES.NUMBER
          ? Util.Functions.ConvertArabicNumberToEnglish(text)
          : text
      );
    };

    const getInputType = () => {
      switch (field.type) {
        case FIELD_TYPES.NUMBER:
          return 'number';
        case FIELD_TYPES.EMAIL:
          return 'text';
        case FIELD_TYPES.PHONE:
          return 'mobile';
        case FIELD_TYPES.PASSWORD:
          return 'password';
        default:
          return 'text';
      }
    };

    const keyboardType = () => {
      switch (field.type) {
        case FIELD_TYPES.NUMBER:
          return 'numeric';
        case FIELD_TYPES.EMAIL:
          return 'email-address';
        case FIELD_TYPES.PHONE:
          return 'phone-pad';
        case FIELD_TYPES.PASSWORD:
          return 'visible-password';
        default:
          return 'default';
      }
    };

    return (
      <Field
        name={field.name}
        component={InputField}
        placeholder={field.placeholder || field.label || ''}
        value={value || ''}
        onChangeText={handleChangeText}
        onBlur={onBlur}
        disabled={disabled || false}
        inputHintKey={resolvedHelpText ?? field.helpText}
        keyboardType={keyboardType()}
        type={getInputType()}
      />
    );
  }

  private static createPhoneNumberField(
    props: IFormFieldProps
  ): React.ReactElement {
    const { field, value, disabled, onChange, onCountryChange } = props;

    // Use country code options from field configuration
    const countryCodeOptions =
      field.options?.map((option) => ({
        label: option.label,
        value: option.value.toString(),
        flag: option.icon,
      })) || [];

    // Disable country code if there's only one option or if explicitly disabled
    const disabledCountryCode =
      (field as any).disabledCountryCode !== undefined
        ? (field as any).disabledCountryCode
        : countryCodeOptions.length === 1;

    return (
      <Field
        name={field.name}
        withCountryCode={field.withCountryCode || false}
        component={PhoneNumberField}
        label={field.label || field.placeholder || ''}
        placeholder={field.placeholder || field.label || ''}
        onTextChange={(value: string) => {
          onChange(value);
        }}
        onCountryCodeChange={(value: IDropDownOption) => {
          onCountryChange?.(value);
        }}
        countryCodeFieldName="countryCode"
        value={value}
        disabled={disabled || false}
        countryCodeOptions={countryCodeOptions}
        disabledCountryCode={disabledCountryCode}
      />
    );
  }

  private static createTextAreaField(
    props: IFormFieldProps
  ): React.ReactElement {
    const { field, value, onChange, onBlur, disabled, resolvedHelpText } = props;

    return (
      <Field
        name={field.name}
        component={InputField}
        placeholder={field.placeholder || field.label || ''}
        value={value || ''}
        numberOfLines={field.numberOfLines || 3}
        maxLength={field.maxLength || 100}
        multiline={true}
        inputHeight={field.minHeight || 100}
        onChangeText={onChange}
        onBlur={onBlur}
        disabled={disabled || false}
        inputHintKey={resolvedHelpText ?? field.helpText}
      />
    );
  }

  private static createBankField(props: IFormFieldProps): React.ReactElement {
    const { field, formValues, disabled, setFieldValue } = props;
    const bankFieldConfig = field as any;

    // Read from new structure (fields.*)
    const fields = bankFieldConfig.fields;
    if (!fields) {
      throw new Error(
        'Bank field must have fields.reference, fields.bank, and/or fields.branch'
      );
    }

    // Get reference lookup URL from new structure
    const getReferenceLookupUrl = () => {
      if (fields.reference?.request?.url) {
        const { baseUrl } = parseRequestUrl(fields.reference.request.url);
        return baseUrl;
      }
      return 'v1/moneygram/banks/ifsc-lookup';
    };

    return (
      <BankField
        field={field}
        formValues={formValues || {}}
        disabled={disabled || false}
        setFieldValue={setFieldValue}
        referenceCodeFieldName={fields.reference?.name}
        bankFieldName={fields.bank?.name || 'bankId'}
        branchFieldName={fields.branch?.name || 'branchId'}
        referenceCodeLookupApiUrl={getReferenceLookupUrl()}
        countryCode={bankFieldConfig.countryCode}
        mtoType={bankFieldConfig.mtoType}
      />
    );
  }
}

const styles = StyleSheet.create({
  dateRangeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  dateRangeHorizontal: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
    alignItems: 'flex-start', // Align items to the top
  },
  dateRangeVertical: {
    flexDirection: 'column',
    gap: 20,
    width: '100%',
  },
  dateFieldContainer: {
    flex: 1,
  },
  dateFieldHorizontal: {
    flex: 1,
    minWidth: 0, // Prevents flex items from overflowing
    maxWidth: '50%', // Ensures equal width distribution
  },
  dateFieldVertical: {
    flex: undefined,
    width: '100%',
  },
});
