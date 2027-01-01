// @flow

import React, {forwardRef, useImperativeHandle} from 'react';
import {
  Animated,
  StyleProp,
  TextStyle,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from 'react-native';
import Text from 'src/components/TextV2';
import Icon from 'src/components/IconsV2';
import FlexiblePicker from 'src/components/flexiblePicker';
import {t} from 'i18next';
import {IFlexablePickerOnClick} from 'src/components/flexiblePicker/utils/interface';
import {DatePickerMode} from 'src/components/flexiblePicker/utils/enum';
import useController from './controller';

export interface CustomDatePickerProps {
  onChange?: IFlexablePickerOnClick;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  inputFieldStyle?: StyleProp<ViewStyle>;
  inputFieldFontStyle?: StyleProp<TextStyle>;
  label?: string;
  icon?: string;
  iconFill?: string;
  iconHeight?: number;
  iconWidth?: number;
  withRange: boolean;
  isHijri: boolean;
  mode: DatePickerMode;
  initialStartDate?: Date;
  initialEndDate?: Date;
  initialNumber?: number;
  format?: string;
}

export interface CustomDatePickerRef {
  reset: () => void;
}

const CustomDatePicker = forwardRef<CustomDatePickerRef, CustomDatePickerProps>(
  (props, ref) => {
    const {
      selectedValue,
      show,
      SharedStyle,
      animatedLabelStyle,
      AppStylesV2,
      setShow,
      setSelectedValue,
      handleSelectedText,
      InputStyle,
      showDatepicker,
      moveTextBottom,
    } = useController(props);

    const [isMount, setIsIsMount] = React.useState(true);

    useImperativeHandle(ref, () => ({
      reset: () => {
        setSelectedValue(undefined);
        moveTextBottom();
        setIsIsMount(false);
        setTimeout(() => {
          setIsIsMount(true)
        },100) 
      },
      setSelectedValue: setSelectedValue,
    }));

    return (
      <View>
        <View style={[props.style]}>
          <TouchableWithoutFeedback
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
                <Animated.Text style={[SharedStyle.label, animatedLabelStyle]}>
                  {props.label || t('general.pleaseSelect')}
                </Animated.Text>

                {selectedValue && (
                  <Text
                    weight="light"
                    size="16"
                    color={AppStylesV2.content_heading}
                    style={props.inputFieldFontStyle}>
                    {handleSelectedText()}
                  </Text>
                )}
              </View>
              <Icon
                name={props.icon || 'Calender'}
                fill={props.iconFill || AppStylesV2.button_primary}
                height={props.iconHeight || 22}
                width={props.iconWidth || 22}
              />
            </View>
          </TouchableWithoutFeedback>
        </View>
        {
          isMount &&
          <FlexiblePicker
          {...props}
          isVisible={show}
          setIsVisible={setShow}
          initialNumber={props.initialNumber}
          onSelect={(newDate) => {
            props.onChange?.(newDate);
            setSelectedValue(newDate);
          }}
        />
        }   
      </View>
    );
  }
);

export default CustomDatePicker;
