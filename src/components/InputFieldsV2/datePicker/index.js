// @flow
import * as React from 'react';
import {useEffect, useMemo} from 'react';
import {
  Animated,
  Modal,
  Platform,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import {SharedStyles, StyleFieldBasedOnProps} from '../_sharedStyle';
import Text from '../../TextV2';
import Icon from '../../IconsV2';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import CardV2 from '../../CardV2';
import Button from '../../ButtonV2';
import type {
  TextStyle,
  ViewStyle,
} from 'react-native/Libraries/StyleSheet/StyleSheet';
import type {IOSMode} from '@react-native-community/datetimepicker/src/types';
import getTestId from 'urpay/utils/getTestId';
import {BottomHint} from '../bottomHint';
import i18n from 'src/i18next/i18n';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Field = {
  name?: string,
  value?: Date | null,
};

type Props = {
  style?: ViewStyle,
  containerStyle?: ViewStyle,
  placeholder?: string,
  label: string,
  name?: string,
  form?: any,
  field?: Field,
  value?: Date | null,
  onChange: (date: Date) => void,
  initialDate?: Date,
  maxAllowed?: any,
  minAllowed?: any,
  disabled?: boolean,
  icon?: string,
  iconFill?: string,
  iconHeight?: number,
  iconWidth?: number,
  inputFieldFontStyle?: TextStyle,
  validationText?: string,
  mode?: IOSMode,
  format?: string,
  inputFieldStyle?: ViewStyle,
  invalidDateLabel?: string,
};

const isIOS = Util.Functions.IsIOS();
const isAndroid = Platform.OS === 'android';

export const DatePicker = ({placeholder = 'dd-mm-yyyy', withoutMinDate = false, ...props}: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const SharedStyle = useStyle(SharedStyles);

  const {t} = useTranslation();
  const [date, setDate] = React.useState<Date | null>(null);
  const [isDateSelected, setDateSelected] = React.useState(false);
  const [show, setShow] = React.useState(false);
  const moveText = React.useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (props.field?.value || props.value) {
      setDateSelected(true);
      moveTextTop();
      if (!date && props.value) {
        setDate(props.value);
      }
    } else if (
      (props.field && !props.field?.value) ||
      (!props.field && !props.value)
    ) {
      setDateSelected(false);
      moveTextBottom();
    }
  }, [props.field, props.field?.value, props.value]);

  const isInvalid: any =
    props.form &&
    props.form.errors &&
    props.form.errors[props.field?.name] &&
    props.form.submitCount > 0;

  /**
   * Style input field
   * @returns {[*]}
   */
  const InputStyle = () => {
    return StyleFieldBasedOnProps(
      show,
      isInvalid,
      !!props.disabled,
      SharedStyle
    );
  };

  const onChange = (event: Record<string, mixed>, selectedDate: Date) => {
    if (isAndroid) {
      setShow(false);
      if (event?.type === 'set') {
        moveTextTop();
        setDateSelected(!!selectedDate);
      }
    }
    if (selectedDate) {
      const currentDate = selectedDate || date;
      setDate(currentDate);
      if (isAndroid) {
        if (props.form) {
          props.form?.setFieldTouched?.(props.field.name, true);
          props.form?.setFieldValue?.(
            props.field.name,
            moment(currentDate).locale('en')
          );
          if (props.onChange) {
            props?.onChange(currentDate);
          }
        } else {
          props.onChange(moment(currentDate).locale('en'));
        }
      }
      //set date
    }
  };

  const showDatepicker = () => {
    setShow(true);
    if (!date) {
      const fallbackDate =
        props.field?.value ||
        props.value ||
        props.maxAllowed ||
        new Date();
      setDate(fallbackDate);
    }
    if (props.form && Util.Functions.IsIOS() === false) {
      props.form?.setFieldTouched?.(props.field?.name, true);
    }
  };

  const closeDatePicker = (date: Date | null) => {
    setShow(false);
    setDateSelected(!!date);
    const fallbackDate =
      props.field?.value || props.value || props.maxAllowed || new Date();
    let _date = date === null ? fallbackDate : date;
    moveTextTop();
    if (props.form) {
      props.form?.setFieldTouched?.(props.field?.name, true);
      props.form?.setFieldValue?.(
        props.field?.name,
        moment(_date).locale('en')
      );
      if (typeof props.onChange === 'function') {
        props.onChange(_date);
      }
    } else {
      props.onChange(_date);
    }
  };

  const validationMessage = () => {
    if (
      props.form &&
      props.form.errors &&
      props.form.errors[props.field?.name] &&
      props.form.touched[props.field?.name] === true
    ) {
      return (
        <BottomHint
          message={props.form?.errors[props.field?.name]}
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

  const textInputLabelColor = () => {
    const labelColor = useMemo(
      () =>
        isInvalid ? {color: AppStylesV2.content_negative} : labelAnimationColor,
      [isInvalid]
    );
    return labelColor;
  };
  const minimumDateProps = props.minAllowed ?? new Date(1900, 0, 1);
  const renderDatePicker = () => {
    if (!show) {
      return null;
    }
    return Util.Functions.IsIOS() === true ? (
      <Modal visible={show} transparent={true} animationType={'fade'}>
        <View
          {...props}
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: AppStylesV2.background_dark_20,
            paddingHorizontal: 20,
          }}>
          <CardV2
            style={{
              alignItems: 'center',
              justifyContent: 'space-evenly',
              paddingHorizontal: 8,
              paddingVertical: 9,
            }}>
            <View style={{padding: 0}}>
              <DateTimePicker
                {...props}
                testID="dateTimePicker"
                value={date ?? new Date()}
                mode={props.mode ? props.mode : 'date'}
                is24Hour={true}
                display="spinner"
                onChange={onChange}
                locale={i18n.language}
                accentColor={AppStylesV2.primary}
                themeVariant={AppStylesV2.isDark ? 'dark' : 'light'}
                maximumDate={props.maxAllowed}
                minimumDate={
                  withoutMinDate ? undefined : minimumDateProps
                }
                format={props.format ? props.format : 'DD.MM.YYYY'}
                textColor={AppStylesV2.content_heading}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                width: '100%',
                justifyContent: 'space-evenly',
                marginTop: 4,
              }}>
              <Button
                size={'medium'}
                type={'primary'}
                action={() => closeDatePicker(date)}
                label={t('Select.Button')}
                style={{minWidth: '46%'}}
              />
              <Button
                size={'medium'}
                type={'secondary'}
                action={() => setShow(false)}
                label={t('Cancel.Button')}
                style={{minWidth: '46%'}}
              />
            </View>
          </CardV2>
        </View>
      </Modal>
    ) : (
      <DateTimePicker
        testID="dateTimePicker"
        {...props}
        value={date ?? new Date()}
        mode={props.mode ? props.mode : 'date'}
        display="spinner"
        onChange={onChange}
        key={date?.toISOString()}
        style={{
          flex: 1,
        }}
        locale={i18n.language}
        maximumDate={props.maxAllowed}
        minimumDate={withoutMinDate ? undefined : minimumDateProps}
        format={props.format ? props.format : 'DD.MM.YYYY'}
      />
    );
  };

  return (
    <View style={props.containerStyle}>
      <View style={[props.style]}>
        <TouchableWithoutFeedback
          {...getTestId(
            (props.accessibilityLabel || props.testID)?.replace?.('testID-', '')
          )}
          disabled={props.disabled}
          onPress={showDatepicker}>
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
            <View>
              <Animated.Text
                style={[
                  SharedStyle.label,
                  textInputLabelColor(),
                  labelAnimationSize,
                  animStyle,
                ]}>
                {props.label || t('general.pleaseSelect')}
              </Animated.Text>
              {isDateSelected ? (
                <Text
                  weight={'light'}
                  size={'16'}
                  color={AppStylesV2.content_heading}
                  style={[props.inputFieldFontStyle]}>
                  {props.field
                    ? moment(props.field.value)
                        ?.locale('en')
                        ?.format('DD.MM.YYYY') === 'Invalid date'
                      ? props.invalidDateLabel || 'Invalid date'
                      : moment(props.field?.value)
                          ?.locale('en')
                          ?.format(props.format ? props.format : 'DD.MM.YYYY')
                    : moment(props.value)
                        ?.locale('en')
                        ?.format(props.format ? props.format : 'DD.MM.YYYY')}
                </Text>
              ) : null}
            </View>
            <Icon
              name={props.icon || 'Calender'}
              fill={props.iconFill || AppStylesV2.button_primary}
              height={props.iconHeight || 22}
              width={props.iconWidth || 22}
            />
          </View>
        </TouchableWithoutFeedback>
        {validationMessage()}
      </View>
      {renderDatePicker()}
    </View>
  );
};
