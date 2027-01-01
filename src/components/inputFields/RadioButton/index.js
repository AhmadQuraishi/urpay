// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {RadioButton_Item} from './item';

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
};
export const RadioButton = (props: Props) => {
  const onPress = (id: string) => {
    if (props.form) {
      props.form.setFieldTouched(props.field.name, true);
      props.form.setFieldValue(props.field.name, id);
    } else {
      props.onChange(id);
    }
  };

  const fieldValue = () => {
    return props.field ? props.field.value : props.value;
  };
  return (
    <View
      {...getTestId('View.33b4d1a7-6004-484c-8cf8-17153775ee1f')}
      style={{
        flexDirection: props.direction == 'row' ? 'row' : 'column',
        //justifyContent: 'space-between',
      }}>
      <View
        {...getTestId('View.e2ef36bb-ebb3-48fe-a684-41aaf4eaff0b')}
        style={[{flexDirection: 'column'}, props.style]}>
        {props.options.map((item, index) => (
          <RadioButton_Item
            {...getTestId(
              'RadioButton_Item.e6f6ec82-c93c-4b64-9bc9-7e9b8beed34b'
            )}
            index={index}
            key={item.value}
            widthShadow={props.withShadow}
            size={props.size}
            isSelected={item.value === fieldValue()}
            label={item.label}
            onPress={onPress}
            id={item.value}
            radioFill={props.radioFillStyle}
            radioBorder={props.radioBorderStyle}
            color={props.color}
            icon={props.icon}
            style={{marginRight: props.direction == 'row' ? 50 : 0}}
          />
        ))}
      </View>
    </View>
  );
};
