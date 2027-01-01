// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect, useMemo} from 'react';
import {Animated, Modal, TouchableWithoutFeedback, View} from 'react-native';
import moment from 'moment';
import MonthPicker from 'react-native-month-year-picker';
import {SharedStyles, StyleFieldBasedOnProps} from '../_sharedStyle';
import Text from '../../TextV2';
import Icon from '../../IconsV2';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import i18n from 'src/i18next/i18n';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {BottomHint} from '../bottomHint';

type Props = {
  label: string,
  name: string,
  form?: any,
  field?: any,
  value?: string,
  styleType?: any,
  validationMessage?: string,
  onChange?: (date: Date) => void,
  initialDate?: Date,
  maxAllowed?: Date,
  minAllowed?: Date,
  childrenStyle?: any,
  disabled?: boolean,
  format?: string,
  labelStyle?: TextStyle,
  hideDateValue?: boolean,
  primaryLabel?: String,
  secondaryLabel?: String,
};
export const MonthYearPicker = ({placeholder = 'dd-mm-yyyy', initialDate = new Date(), hideDateValue = false, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const SharedStyle = useStyle(SharedStyles);
  const {t} = useTranslation();
  const [date, setDate] = React.useState(null);
  const [show, setShow] = React.useState(false);
  const moveText = React.useRef(new Animated.Value(0)).current;

  /**
   * Style input field
   * @returns {[*]}
   */

  const isInvalid: any =
    props.form &&
    props.form.errors &&
    props.form.errors[props.field.name] &&
    props.form.touched[props.field.name] === true;

  const InputStyle = () => {
    return StyleFieldBasedOnProps(show, isInvalid, props.disabled, SharedStyle);
  };

  const onChange = (event, selectedDate) => {
    closeDatePickerAndroid(selectedDate);
    if (selectedDate) {
      moveTextTop();
      // const currentDate = selectedDate || date;
      const currentDate = moment(selectedDate || date)
        .add(-1 * selectedDate.getTimezoneOffset(), 'minutes')
        .endOf('month')
        .toDate();

      setDate(currentDate);
      if (props.form) {
        props.form.setFieldTouched(props.field.name, true);
        props.form.setFieldValue(
          props.field.name,
          moment(currentDate).locale('en')
        );
        if (typeof props.onChange === 'function') {
          props.onChange(moment(currentDate).locale('en'));
        }
      } else {
        props.onChange(moment(currentDate).locale('en'));
      }
    }
  };

  const showDatepicker = () => {
    setShow(true);
  };

  const setCurrentDate = () => {
    setDate(initialDate);
    return initialDate;
  };
  const closeDatePicker = () => {
    setShow(false);
    let newDate;
    newDate = date ?? setCurrentDate();
    if (props.form) {
      props.form.setFieldTouched(props.field.name, true);
      props.form.setFieldValue(props.field.name, moment(newDate).locale('en'));
      if (typeof props.onChange === 'function') {
        props.onChange(moment(newDate).locale('en'));
      }
    } else {
      props.onChange(moment(newDate).locale('en'));
    }
  };

  const closeDatePickerAndroid = (date) => {
    setShow(false);
  };

  const onValueChange = (event, newDate) => {
    setDate(newDate);
    moveTextTop();
    //closeDatePicker(selectedDate)
  };
  const validationMessage = () => {
    if (
      props.form &&
      props.form.errors &&
      props.form.errors[props.field.name] &&
      props.form.touched[props.field.name] === true
    ) {
      return (
        <BottomHint
          message={props.form.errors[props.field.name]}
          color={AppStylesV2.content_negative}
          icon={'CircleInfo'}
        />
      );
    } else if (props.validationText) {
      return (
        <BottomHint
          message={props.validationText}
          color={AppStylesV2.content_negative}
          icon={'CircleInfo'}
        />
      );
    } else {
      return null;
    }
  };

  const moveTextTop = () => {
    Animated.timing(moveText, {
      toValue: 1,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const moveTextBottom = () => {
    Animated.timing(moveText, {
      toValue: 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const animStyle = {
    transform: [
      {
        translateY: moveText.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -5],
        }),
      },
    ],
  };

  const labelAnimationColor = {
    color: moveText.interpolate({
      inputRange: [0, 1],
      outputRange: [AppStylesV2.content_heading, AppStylesV2.content_paragraph],
    }),
  };
  const labelAnimationSize = {
    fontSize: moveText.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 10],
    }),
  };
  const textInputLabelColor = () => {
    let labelColor = useMemo(
      () =>
        (labelColor = isInvalid
          ? {color: AppStylesV2.content_negative}
          : labelAnimationColor),
      [isInvalid]
    );
    return labelColor;
  };

  useEffect(() => {
    if (props.field?.value || props.value) {
      moveTextTop();
      setDate(moment(props.field?.value || props.value).toDate());
    } else {
      setDate(null);
      moveTextBottom();
    }
  }, [props.field?.value, props.value]);

  const onCancel = () => {
    setDate(null);
    setShow(false);
    moveTextBottom();
  };

  return (
    <>
      <View
        {...getTestId('View.fe5a28d9-dced-4901-8184-d597ee0fb587')}
        style={[props.style]}>
        <TouchableWithoutFeedback
          {...getTestId(
            'TouchableWithoutFeedback.c7519180-c436-4b41-ab4c-b519776c39a9'
          )}
          disabled={props.disabled}
          onPress={showDatepicker}>
          <View
            {...getTestId('View.7328e377-2288-41ca-ac41-ce1fd9f1cb43')}
            style={[
              ...InputStyle(),
              {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              },
              props.inputFieldStyle,
            ]}>
            <View {...getTestId('View.5500ea28-70ac-4b87-9c17-1526cc6ad478')}>
              <Animated.Text
                style={[
                  SharedStyle.label,
                  textInputLabelColor(),
                  labelAnimationSize,
                  animStyle,
                ]}>
                {props.label || t('general.pleaseSelect')}
              </Animated.Text>
              {date !== null && !props?.hideDateValue && (
                <Text
                  {...getTestId('Text.f2f2f7c1-faa2-4caa-b619-06bf0335e576')}
                  weight={'light'}
                  size={'16'}
                  color={AppStylesV2.content_heading}
                  style={[
                    {
                      flex: 1,
                    },
                    props.inputFieldFontStyle,
                  ]}>
                  {props.field
                    ? moment(props.field.value).format(
                        props.format ?? 'MM.YYYY'
                      )
                    : props.value}
                </Text>
              )}
            </View>
            <Icon
              {...getTestId('Icon.4a213d0d-e1a2-4070-8661-f5747a251d0d')}
              name={props.icon || 'DownArrow'}
              fill={props.iconFill || AppStylesV2.content_paragraph}
              height={22}
              width={22}
            />
          </View>
        </TouchableWithoutFeedback>
        {validationMessage()}
      </View>
      {Util.Functions.IsIOS() === true ? (
        <Modal
          {...getTestId('Modal.ec320f7f-ec5c-49fc-822f-5eeadc96a3c2')}
          visible={show}
          transparent={true}
          animationType={'fade'}>
          <View
            {...getTestId('View.a4ef51ff-1edc-4300-aac0-cc5472d99307')}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: AppStylesV2.blur_color_1,
              paddingHorizontal: 32,
            }}>
            {show && (
              <MonthPicker
                {...getTestId(
                  'MonthPicker.a6e0016d-cfad-4e0b-8607-b456b769d63d'
                )}
                value={date || initialDate}
                onChange={onChange}
                style={{flex: 1}}
                autoTheme={false}
                maximumDate={props.maxAllowed}
                minimumDate={props.minAllowed}
                locale={i18n.language === 'ar' ? 'ar-en' : 'en'}
                format={props.format ? props.format : 'MM/YYYY'}
              />
            )}
          </View>
        </Modal>
      ) : show ? (
        <>
          <MonthPicker
            {...getTestId('MonthPicker.afc14379-92d2-4b3d-8c78-76a48bd96490')}
            value={date || initialDate}
            onChange={onChange}
            style={{flex: 1}}
            maximumDate={props.maxAllowed}
            minimumDate={props.minAllowed}
            autoTheme={false}
            format={props.format ? props.format : 'MM/YYYY'}
            locale={i18n.language}
            okButton={props?.primaryLabel || 'Select'}
            cancelButton={props?.secondaryLabel || 'Cancel'}
          />
        </>
      ) : null}
    </>
  );
};
