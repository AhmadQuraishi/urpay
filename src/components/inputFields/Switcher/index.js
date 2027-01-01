// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {Switch, StyleSheet} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  name?: string,
  form?: any,
  field?: any,
  style?: Object,
  value: Boolean,
  upperFunction: () => void,
};

const Switcher = ({style = {}, value = false, upperFunction = (value) => {}, ...props}: Props) => {
  const {AppStylesV2} = useTheme();

  const onChange = (value) => {
    if (props.form) {
      props.form.handleChange(props.field.name)(
        value === true ? 'true' : 'false'
      );
    } else {
      upperFunction(value);
    }
  };

  const currentValue = () => {
    return props.field ? props.field.value === 'true' : value;
  };

  const isFieldDisabled = () => {
    if (props.form) {
      return props.form.isSubmitting === true;
    } else {
      return props.disabled === true;
    }
  };

  return (
    <Switch
      {...getTestId(
        'Switch.d1583aa8-cf20-49ca-b2b1-f0a3dfccaa24.' + props.index
      )}
      style={[style, styles.switch]}
      disabled={isFieldDisabled()}
      accessibilityRole={'button'}
      trackColor={{
        false: AppStylesV2.content_paragraph,
        true: AppStylesV2.button_primary, // MUST BE CHANGED
      }}
      thumbColor={AppStylesV2.content_inverted}
      ios_backgroundColor={AppStylesV2.background_light_10}
      onValueChange={onChange}
      value={currentValue()}
    />
  );
};const styles = StyleSheet.create({
  switch: {
    transform: [{scale: 1}],
  },
});
export default Switcher;
