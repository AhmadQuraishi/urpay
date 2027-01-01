// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback, useEffect} from 'react';
import {
  I18nManager,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import MonthPicker from 'react-native-month-year-picker';
import {SharedStyles, StyleFieldBasedOnProps} from '../_sharedStyle';
import styles from './style';
import Text from '../../Text';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {dateFormatter} from 'src/util/dateUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  label: string,
  name: string,
  form?: any,
  field?: any,
  value?: string,
  styleType: any,
  validationMessage: string,
  onChange: (date: Date) => void,
  initialDate: Date,
  maxAllowed: {value: number, type: 'days' | 'months'},
  minAllowed: {value: number, type: 'days' | 'months'},
  childrenStyle: any,
  disabled: boolean,
};
export const DatePickerV2 = ({placeholder = 'dd-mm-yyyy', initialDate = new Date(), ...props}: Props) => {
  const SharedStyle = useStyle(SharedStyles);
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const {t} = useTranslation();
  const [date, setDate] = React.useState(null);
  const [show, setShow] = React.useState(false);

  /**
   * Style input field
   * @returns {[*]}
   */
  const InputStyle = () => {
    const isInvalid: any =
      props.form &&
      props.form.errors &&
      props.form.errors[props.field.name] &&
      props.form.touched[props.field.name] === true;
    return StyleFieldBasedOnProps(
      false,
      props.styleType,
      isInvalid,
      false,
      props.disabled === true,
      SharedStyle
    );
  };

  useEffect(() => {
    const incomingDate = moment(
      props.field?.value || props.value,
      'DD.MM.YYYY'
    );
    if (!incomingDate.isValid()) {
      return;
    }

    const currentDate = moment(incomingDate)
      .set('hours', 24)
      .add(new Date().getTimezoneOffset(), 'minutes')
      .toDate();
    setDate(currentDate);
  }, [props.value, props.field?.value]);

  const onChange = (event, selectedDate) => {
    setShow(false);
    setDate(selectedDate || new Date());
    closeDatePicker(event?.nativeEvent?.timestamp || selectedDate);
  };

  const showDatepicker = useCallback(() => {
    setShow(true);
    if (!date) {
      setDate(new Date());
    }
  }, [date]);

  const closeDatePicker = (date) => {
    if (date) {
      setShow(false);
      if (props.form) {
        props.form.setFieldTouched(props.field.name, true);
        props.form.setFieldValue(props.field.name, moment(date).locale('en'));
        if (typeof props.onChange === 'function') {
          props.onChange(moment(date).locale('en'));
        }
      } else {
        props.onChange(moment(date).locale('en'));
      }
    }
  };

  const closeDatePickerAndroid = (date) => {
    setShow(false);
    if (props.form) {
      props.form.setFieldTouched(props.field.name, true);
      props.form.setFieldValue(props.field.name, moment(date).locale('en'));
      if (typeof props.onChange === 'function') {
        props.onChange(moment(date).locale('en'));
      }
    } else {
      props.onChange(moment(date).locale('en'));
    }
  };

  const closeDatePickerAndroidV2 = () => {
    setShow(false);
    if (typeof props.onChange === 'function') {
      props.onChange(moment(initialDate).locale('en'));
    }
  };

  const onValueChange = useCallback(
    (event, newDate) => {
      const selectedDate = newDate || date;
      const currentDate = moment(selectedDate)
        .set('hours', 24)
        .add(selectedDate.getTimezoneOffset(), 'minutes')
        .toDate();
      setDate(currentDate);
    },
    [date]
  );

  const confirmSelection = () => {
    closeDatePicker(date);
  };

  const validationMessage = () => {
    if (
      props.form &&
      props.form.errors &&
      props.form.errors[props.field.name] &&
      props.form.touched[props.field.name] === true
    ) {
      return (
        <Text
          {...getTestId('Text.5c11a331-bfff-4723-b6be-60ad758e98a5')}
          size={3}
          weight={'light'}
          style={SharedStyle.errorMessage}>
          {props.form.errors[props.field.name]}
        </Text>
      );
    } else if (props.validationText) {
      return (
        <Text
          {...getTestId('Text.1fb381a4-7391-4553-8987-02d669380300')}
          size={3}
          weight={'light'}
          style={SharedStyle.errorMessage}>
          {props.validationText}
        </Text>
      );
    } else {
      return null;
    }
  };

  return (
    <>
      <View
        {...getTestId('View.26a6d104-8a93-488f-8ce9-a207dd444a63')}
        style={[props.style]}>
        <TouchableWithoutFeedback
          {...getTestId(
            'TouchableWithoutFeedback.068e0078-ce23-4a8d-8615-b3faf8438cd7'
          )}
          onPress={!props.disabled ? showDatepicker : null}>
          <View {...getTestId('View.34327097-cfdd-42d6-a9be-567039d2818d')}>
            {props.label && (
              <Text
                {...getTestId('Text.12bee517-ae34-4cd0-b9be-6216ce16c25e')}
                size={5}
                weight={'regular'}
                style={{
                  ...SharedStyle.label,
                  color: AppStylesV2.content_heading,
                }}>
                {props.label}
              </Text>
            )}
            <View
              {...getTestId('View.8ef73aba-a824-4c14-9922-322821741880')}
              style={[
                ...InputStyle(),
                {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: AppStylesV2.input_default,
                },
                props.inputFieldStyle,
              ]}>
              {date === null && !props.field?.value && !props.value ? (
                <Text
                  {...getTestId('Text.063cf512-a052-4a11-9cda-1d02f70eae8b')}
                  style={[
                    SharedStyle.selectInputField,
                    {color: AppStylesV2.content_paragraph},
                    props.inputFieldFontStyle,
                  ]}>
                  {placeholder}
                </Text>
              ) : (
                <Text
                  {...getTestId('Text.17bc1aa4-9a06-4d7c-8bd8-5f3a1bae8dbc')}
                  style={[
                    SharedStyle.selectInputField,
                    props.inputFieldFontStyle,
                  ]}
                  color={AppStylesV2.content_heading}>
                  {dateFormatter(date, false, props.format ? props.format : 'DD/MM/YYYY')}
                </Text>
              )}
            </View>
          </View>
        </TouchableWithoutFeedback>
        {validationMessage()}
      </View>
      {Util.Functions.IsIOS() === true ? (
        <Modal
          {...getTestId('Modal.f423c907-9177-49be-9b08-5709547f61ec')}
          visible={show}
          transparent={true}
          animationType={'fade'}>
          <View
            {...getTestId('View.8e960e93-e6ef-43c4-a09d-fb2a5f28a4d4')}
            style={style.iosPickerModal}
          />
          <View
            {...getTestId('View.6300208b-7b89-44f2-a0d6-610fd064cdc9')}
            style={style.iosPicker}>
            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.897d7a0f-55ad-4262-af5a-aede08fe7ec0'
              )}
              style={style.cancelContainer}
              onPress={confirmSelection}>
              <Text
                {...getTestId('Text.81939d75-560f-4d00-9336-6e9f53256f1e')}
                size={5}
                style={style.cancelLabel}>
                {t('general.done')}
              </Text>
            </TouchableOpacity>
            {show ? (
              <View
                {...getTestId('View.6ef45488-73c0-4329-a856-e3b289d8a18e')}
                style={{alignItems: 'center', justifyContent: 'space-evenly'}}>
                <DateTimePicker
                  {...getTestId(
                    'DateTimePicker.9082c5aa-8c93-4ecf-93d1-24768f3ae9bf'
                  )}
                  value={date || initialDate}
                  mode={props.mode ? props.mode : 'date'}
                  textColor={AppStylesV2.content_heading}
                  is24Hour={true}
                  display="spinner"
                  onChange={onValueChange}
                  maximumDate={props.maxAllowed}
                  minimumDate={props.minAllowed}
                  locale={I18nManager.isRTL === true ? 'ar-en' : 'en'}
                />
              </View>
            ) : (
              ''
            )}
          </View>
        </Modal>
      ) : show ? (
        <DateTimePicker
          {...getTestId('DateTimePicker.6d96a300-747d-4e0e-b1e2-0273ba7b95da')}
          value={date || initialDate}
          mode={props.mode ? props.mode : 'date'}
          textColor={AppStylesV2.content_heading}
          is24Hour={true}
          display="spinner"
          onChange={onChange}
          style={{flex: 1}}
          maximumDate={props.maxAllowed}
          minimumDate={props.minAllowed}
          format={props.format ? props.format : 'DD/MM/YYYY'}
        />
      ) : null}
    </>
  );
};
