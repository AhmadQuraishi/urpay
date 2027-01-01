// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback, useMemo} from 'react';
import {View} from 'react-native';
import {RadioButton_Item} from './item';
import {Util} from 'src/util';
import {BottomHint} from 'src/components/InputFieldsV2/bottomHint';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  name: string,
  form?: any,
  field?: any,
  value?: string,
  size?: number,
  color?: string,
  withShadow: boolean,
  options: {label: string, value: string}[],
  onChange: (id: string) => void,
  direction?: string,
  icon?: {
    name: string,
  },
  style?: any,
  radioFillStyle?: any,
  radioBorderStyle?: any,
  type: 'filled' | 'outlined',
  textStyle: Object,
  disabled: boolean,
};
const RadioButton = ({size = 20, type = 'outlined', disabled = false, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const onPress = useCallback(
    (id: string) => {
      if (props.form) {
        props.form.setFieldTouched(props.field.name, true);
        props.form.setFieldValue(props.field.name, id);
      } else {
        props.onChange(id);
      }
    },
    [props]
  );

  const fieldValue = useMemo(
    () => (props.field ? props.field.value : props.value),
    [props.field, props.value]
  );

  const errors = useMemo(
    () => Util.Functions.Resolve(props?.field?.name, props?.form?.errors),
    [props?.field?.name, props?.form?.errors]
  );
  return (
    <View
      {...getTestId('View.3873efdc-0881-41f3-955d-6f98be3e687e')}
      style={[props.style]}>
      {props.options?.map((item, index) => (
        <RadioButton_Item
          {...getTestId(
            'RadioButton_Item.18f419af-9846-418b-bede-bbfcb0f0f818'
          )}
          index={index}
          key={`RadioButton_Item-${item.value}-${index}`}
          widthShadow={props.withShadow}
          size={size}
          isSelected={item.value === fieldValue}
          label={item.label}
          onPress={onPress}
          id={item.value}
          color={props.color}
          type={type}
          textStyle={props.textStyle}
          disabled={disabled}
        />
      ))}
      {props.form && errors && (
        <BottomHint
          message={errors}
          color={AppStylesV2.content_negative}
          icon={'CircleInfo'}
        />
      )}
    </View>
  );
};

export default RadioButton;
