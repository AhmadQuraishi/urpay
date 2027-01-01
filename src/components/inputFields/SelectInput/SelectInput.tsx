// @flow
import React from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  TouchableHighlight,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import {Picker} from '@react-native-picker/picker'; //'@react-native-community/picker';
import i18n from 'i18next';
import _ from 'lodash';
import {useTranslation} from 'react-i18next';

import {ActivityIndicator} from '../../ActivityIndicator';
import Icon from '../../IconsV2';

import Text from '../../Text';
import {
  FieldLabelStyle,
  SharedStyles,
  StyleFieldBasedOnProps,
} from '../_sharedStyle';
import styles from './SelectInput.style';
import {SelectInput_Searchable} from './searchableList';

import {Util} from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  name: string;
  label: string;
  form?: any;
  field?: any;
  placeholder?: string;
  options: Array<{label: string; value: string}>;
  isLoading?: boolean;
  styleType: number;
  style?: any;
  inputFieldStyle?: any;
  inputFieldFontStyle?: any;
  disabled: boolean;
  selectedValue: string;
  onValueChange: (value: string) => void;
  validationText?: string;
  onCancel: () => void;
  isCountryList?: boolean;
  isSadadMOI: boolean;
  isFirstAutoSelected?: boolean;
  serchPlaceholder: string;
  header: string;
  hidePleaseSelect?: boolean;
  placeholderInsideTheSearch: string;
  onChange?: (value: string) => void;
};

export const SelectInput = ({type = 'native', disabled = false, styleType = 1, initialValue = '', isCountryList = false, isSadadBills = false, header = i18n.t('general.selectCountry'), isFirstAutoSelected = false, ...props}: Props) => {
  const SharedStyle = useStyle(SharedStyles);

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const [showPicker, setShowPicker] = React.useState(false);
  const [iosValue, setIOSValue] = React.useState(
    props.form?.values[props.field.name]
  );
  const {t} = useTranslation();

  React.useEffect(() => {
    if (props.form?.values && props.field?.name) {
      setIOSValue(props.form?.values[props.field.name]);
    }
  }, [props.form?.values]);

  React.useEffect(() => {
    if (props.options?.length === 1 && isFirstAutoSelected) {
      if (props.form) {
        onSelect(props.options[0].value);
      }
    }
  }, [props.options]);

  const close = () => {
    setShowPicker(false);
    if (props.onCancel) {
      props.onCancel();
    }
    if (Util.Functions.IsIOS() && type !== 'searchable') {
      onSelect(iosValue);
    }
  };

  const openPicker = () => {
    if (isFieldEditable() === false) {
      return;
    }
    if (Platform.OS === 'ios' && props.form) {
      //set first option once we open the picker.
      // props.form.setFieldValue(props.field.name, props.options[0].value);
    }
    setShowPicker?.(true);
  };

  const onSelect = (value) => {
    if (props.form) {
      // const found = _.find(props.options, {value: value});
      props.form?.setFieldTouched(props.field.name, true);
      props.form?.setFieldValue(props.field.name, value);
      props?.onValueChange?.(value);
      props?.onChange?.(value);
    } else {
      if (value === undefined) {
        return;
      }
      props.onValueChange?.(value);
      props?.onChange?.(value);
    }

    if (Platform.OS !== 'ios' || type === 'searchable') {
      setShowPicker?.(false);
    }
  };

  const onIOSValueSelect = (value) => {
    setIOSValue(value);
  };

  /**
   * Get selected label
   * @param value
   * @returns {*}
   */
  const getOptionLabel = (value: string) => {
    const found = _.find(props.options, {value: value});
    if (found) {
      return found.label;
    }
  };

  /**
   * get input field value
   * @returns {*}
   */
  const getInputValue = () => {
    if (props.form) {
      return getOptionLabel(props.form.values[props.field.name]);
    } else {
      return getOptionLabel(props.selectedValue);
    }
  };

  const isAndroidOptionSelected = (value) => {
    if (Platform.OS !== 'ios') {
      if (props.form) {
        return props.form.values[props.field.name] === value;
      } else {
        return props.selectedValue === value;
      }
    }
  };

  const isFieldEditable = () => {
    if (props.form) {
      return props.form.isSubmitting === false && disabled !== true;
    } else {
      return disabled === false;
    }
  };

  /**
   * Style input field
   * @returns {[*]}
   */
  const InputStyle = () => {
    const isInvalid: any =
      props.form &&
      props.form.errors &&
      props.form.errors[props.field.name] &&
      props.form.submitCount > 0;
    return StyleFieldBasedOnProps(
      false,
      styleType,
      isInvalid,
      false,
      disabled === true,
      SharedStyle
    );
  };

  /**
   * get select label.
   * @returns {*}
   */
  const getLabelStyleFromType = () => {
    return FieldLabelStyle(styleType);
  };

  const validationMessage = () => {
    if (
      props.form &&
      props.form.errors &&
      props.form.errors[props.field.name] &&
      props.form.submitCount > 0
    ) {
      return (
        <Text size={3} weight={'light'} style={SharedStyle.errorMessage}>
          {props.form.errors[props.field.name]}
        </Text>
      );
    } else if (props.validationText) {
      return (
        <Text size={3} weight={'light'} style={SharedStyle.errorMessage}>
          {props.validationText}
        </Text>
      );
    } else {
      return null;
    }
  };

  const getSelectedValue = (key) => {
    if (key) {
      const getIndex = (props?.options || [])?.findIndex(
        (item) => item?.value === key
      );
      const obj = getIndex >= 0 ? props.options[getIndex] : {};
      if (obj) {
        return obj?.label;
      }
    } else {
      return (
        <Text
          style={[
            SharedStyle.selectInputField,
            {color: AppStylesV2.content_heading},
            props.inputFieldFontStyle,
          ]}>
          {props.placeholder || t('general.pleaseSelect')}
        </Text>
      );
    }
  };

  const renderField = () => {
    return (
      <TouchableWithoutFeedback
        {...getTestId(`input-field-${props?.field?.name || props.name}`)}
        onPress={openPicker}>
        <View>
          {props.label && (
            <Text
              size={5}
              weight={'regular'}
              style={[SharedStyle.label, getLabelStyleFromType()]}>
              {props.label || t('general.pleaseSelect')}
            </Text>
          )}
          <View
            style={[
              ...InputStyle(),
              {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              },
              props.inputFieldStyle,
            ]}>
            {props.isLoading === true ? (
              <ActivityIndicator
                color={AppStylesV2.content_secondary}
                size={'small'}
              />
            ) : (
              <View
                style={{
                  flexDirection: 'row',
                  flex: 1,
                }}>
                <Text
                  style={[
                    SharedStyle.selectInputField,
                    props.inputFieldFontStyle,
                    {marginRight: 10},
                  ]}
                  ellipsizeMode="tail">
                  {props.field
                    ? getSelectedValue(props.field.value)
                    : getSelectedValue(props.selectedValue)}
                </Text>
                {props.children}
              </View>
            )}
            <View {...getTestId('input-field-DownArrow')}>
              <Icon
                name={'DownArrow'}
                width={18}
                height={18}
                fill={AppStylesV2.button_primary}
                style={{marginEnd: 5}}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  };

  if (type === 'searchable') {
    return (
      <View style={props.style}>
        {renderField()}
        {validationMessage()}
        <SelectInput_Searchable
          visible={showPicker}
          isCountryList={isCountryList}
          isSadadMOI={props.isSadadMOI}
          isSadadBills={isSadadBills}
          onClose={close}
          list={props.options}
          title={t('general.pleaseSelect')}
          onSelect={onSelect}
          description={'XXXX'}
          header={header}
          placeholder={
            props.serchPlaceholder ?? props.placeholderInsideTheSearch
          }
        />
      </View>
    );
  }

  if (Platform.OS === 'ios') {
    return (
      <View style={[props.style]}>
        {renderField()}
        {validationMessage()}
        <Modal visible={showPicker} transparent={true} animationType={'fade'}>
          <View style={style.iosPickerModal} />
          <View style={style.iosPicker}>
            <TouchableOpacity onPress={close} style={style.cancelContainer}>
              <Text size={5} style={style.cancelLabel}>
                {t('general.done')}
              </Text>
            </TouchableOpacity>
            <Picker selectedValue={iosValue} onValueChange={onIOSValueSelect}>
              {!props.hidePleaseSelect ? (
                <Picker.Item
                  {...getTestId(`data-picker`)}
                  color={AppStylesV2.content_heading}
                  label={t('general.pleaseSelect')}
                  value={undefined}
                />
              ) : null}
              {props.options.map((option, index) => {
                return (
                  <Picker.Item
                    {...getTestId(`data-picker-${index}`)}
                    color={AppStylesV2.content_heading}
                    key={option.value}
                    label={option.label}
                    value={option.value}
                  />
                );
              })}
            </Picker>
          </View>
        </Modal>
      </View>
    );
  } else {
    return (
      <View style={[props.style]}>
        {renderField()}
        {validationMessage()}
        <Modal visible={showPicker} transparent={true} animationType={'fade'}>
          <TouchableOpacity
            {...getTestId('data-picker-item')}
            activeOpacity={1}
            style={style.iosPickerModal}
            onPress={() => {
              setShowPicker(false);
            }}
          />
          <View style={style.androidCardContainer}>
            <View style={style.androidPicker}>
              <ScrollView contentContainerStyle={style.androidScroll}>
                {props.options.map((option, index) => {
                  return (
                    <TouchableHighlight
                      {...getTestId(`data-picker-item-${index}`)}
                      key={option.value}
                      hitSlop={{top: 10, left: 10, right: 10, bottom: 10}}
                      activeOpacity={0.5}
                      underlayColor={AppStylesV2.light}
                      style={{
                        backgroundColor: isAndroidOptionSelected(option.value)
                          ? AppStylesV2.light
                          : null,
                      }}
                      onPress={onSelect.bind(this, option.value)}>
                      <View style={style.androidPickerText}>
                        <Text
                          style={{color: AppStylesV2.content_heading}}
                          size={5}>
                          {option.label}
                        </Text>
                      </View>
                    </TouchableHighlight>
                  );
                })}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
    );
  }
};
