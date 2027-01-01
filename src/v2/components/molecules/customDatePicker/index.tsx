// @flow

import React, { forwardRef, useImperativeHandle, useMemo } from 'react';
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
import { t } from 'i18next';
import useController from './controller';
import { IFlexablePickerOnClick } from './flexiblePicker/utils/interface';
import { DatePickerMode } from './flexiblePicker/utils/enum';
import FlexiblePicker from './flexiblePicker';
import { useTranslation } from 'react-i18next';
import { LabelTranslationType } from '../../atoms/text';
import InputFieldHint from 'src/v2/components/atoms/inputFieldHint';

export interface CustomDatePickerProps {
  onChange?: IFlexablePickerOnClick;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  inputFieldStyle?: StyleProp<ViewStyle>;
  inputFieldFontStyle?: StyleProp<TextStyle>;
  label?: LabelTranslationType;
  icon?: string;
  iconFill?: string;
  iconHeight?: number;
  iconWidth?: number;
  withRange?: boolean;
  isHijri?: boolean;
  mode: DatePickerMode;
  minDate?: Date;
  initialStartDate?: Date;
  initialEndDate?: Date;
  initialNumber?: number;
  format?: string;
  initialDate?: Date;
  parentError?: string;
  errorMsg?: LabelTranslationType;
  successMsg?: LabelTranslationType;
  hintMsg?: LabelTranslationType;
}

export interface CustomDatePickerRef {
  reset: () => void;
}

const CustomDatePicker = forwardRef<CustomDatePickerRef, CustomDatePickerProps>(
  (props, ref) => {
    const {
      isInvalid,
      hintData,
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
    const { t } = useTranslation();

    useImperativeHandle(ref, () => ({
      reset: () => {
        setSelectedValue(undefined);
        moveTextBottom();
      },
      setSelectedValue: setSelectedValue,
    }));

    const combindStyle = React.useMemo(() => {
      return [SharedStyle.label, animatedLabelStyle];
    }, [SharedStyle.label, animatedLabelStyle]);

    const renderedLabel = props.label
      ? typeof props.label === 'string'
        ? props.label
        : props.label.interpolationMap
        ? t(props.label.key, props.label.interpolationMap)
        : t(props.label.key)
      : t('general.pleaseSelect');

    return (
      <View>
        <View style={props.style}>
          <TouchableWithoutFeedback
            disabled={props.disabled}
            onPress={showDatepicker}
          >
            <View
              style={[
                ...InputStyle(),
                {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                },
                props.inputFieldStyle,
                isInvalid && {
                  borderWidth: 1,
                  borderColor: AppStylesV2.content_negative,
                },
              ]}
            >
              <View>
                <Animated.Text
                  style={[
                    SharedStyle.label,
                    animatedLabelStyle,
                    isInvalid && { color: AppStylesV2.content_negative },
                  ]}
                >
                  {renderedLabel}
                </Animated.Text>

                {selectedValue && (
                  <Text
                    weight="light"
                    size="16"
                    color={AppStylesV2.content_heading}
                    style={[
                      props.inputFieldFontStyle,
                      isInvalid && { color: AppStylesV2.content_negative },
                    ]}
                  >
                    {handleSelectedText()}
                  </Text>
                )}
              </View>
              <Icon
                name={props.icon || 'Calender'}
                fill={props.iconFill || AppStylesV2.neutrals_200}
                height={props.iconHeight || 22}
                width={props.iconWidth || 22}
              />
            </View>
          </TouchableWithoutFeedback>
          {!!hintData && (
            <View style={SharedStyle.hintContainer}>
              <InputFieldHint type={hintData.type} label={hintData.msg} />
            </View>
          )}
        </View>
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
      </View>
    );
  }
);

export default CustomDatePicker;
