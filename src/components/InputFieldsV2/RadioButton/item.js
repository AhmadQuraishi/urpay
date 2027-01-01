// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Text from '../../TextV2';
import {Radio_Button} from './radioButton';
import getTestId from 'urpay/utils/getTestId';
import {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  id: string,
  isSelected: boolean,
  onPress(id: string): void,
  label: string,
  size?: number,
  color: string,
  type: 'filled' | 'outlined',
  containerStyle: ViewStyle,
  textStyle?: Object,
  disabled: boolean,
};
export const RadioButton_Item = ({size = 20, type = 'outlined', disabled = false, ...props}: Props): * => {
  const {AppStylesV2} = useTheme();

  return (
    <TouchableOpacity
      {...getTestId(`radio-item-${props.index}`)}
      disabled={disabled}
      onPress={props.onPress.bind(this, props.id)}
      hitSlop={{top: 10, bottom: 10}}>
      <View
        style={[
          {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 15,
            justifyContent: 'space-between',
            backgroundColor: AppStylesV2.background_light,
            borderRadius: AppStylesV2.border_radius,
            paddingVertical: 20,
            paddingHorizontal: 15,
            borderColor: AppStylesV2.background_default,
            borderWidth: 2,
          },
          props.isSelected && {
            borderColor: AppStylesV2.border_action,
          },
          props.containerStyle,
        ]}>
        <Text
          size={'14'}
          color={AppStylesV2.content_heading}
          style={[{flex: 1}, props.textStyle]}>
          {props.label}
        </Text>
        <Radio_Button {...props} />
      </View>
    </TouchableOpacity>
  );
};
