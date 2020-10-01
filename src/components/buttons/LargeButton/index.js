import React from 'react';
import {TouchableOpacity, StyleSheet, Text} from 'react-native';
import {AppStyles} from '../../../App.style';

type LargeButtonProps = {
  label: string,
  action: () => void,
  color: 'primary' | 'secondary',
  disabled: boolean,
};

const LargeButton = (props: LargeButtonProps) => {
  const {label, color, action, disabled} = props;

  return (
    <TouchableOpacity
      style={[
        disabled === true ? styles.disableBtnOpacity : '',
        color === 'primary' ? styles.primary : styles.secondary,
        styles.Btn,
        styles.shadow,
      ]}
      onPress={action}
      disabled={disabled}>
      <Text
        style={[
          styles.Txt,
          color === 'primary'
            ? styles.primaryTxt
            : color === 'secondary'
            ? styles.secondaryTxt
            : '',
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};
LargeButton.defaultProps = {
  color: 'primary',
  disabled: false,
};
const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 5,
  },
  Txt: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  primaryTxt: {
    fontSize: 18,
    color: AppStyles.font_white,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  secondaryTxt: {
    color: AppStyles.font_white,
  },
  primary: {
    backgroundColor: AppStyles.button_primary,
  },
  secondary: {
    backgroundColor: AppStyles.button_secondary,
  },
  Btn: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 55,
    width: 300,
    borderRadius: 25,
  },
  disableBtnOpacity: {
    opacity: AppStyles.disabled_opacity,
  },
});

export default LargeButton;
