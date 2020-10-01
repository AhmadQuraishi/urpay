import React from 'react';
import {TouchableOpacity, StyleSheet, Text} from 'react-native';
import Icon from '../../Icons';
import {AppStyles} from '../../../App.style';

type RoundButtonProps = {
  icon: string,
  action: () => void,
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'dark',
  size: String | num,
  iconSize:String | num,
  disabled: boolean,
};

const RoundButton = (props: RoundButtonProps) => {
  const {icon, color, action, size, disabled,iconSize} = props;
  const buttonMood = (color) => {
    switch (color) {
      case 'success':
        return styles.successColor;
      case 'warning':
        return styles.warningColor;
      case 'secondary':
        return styles.secondaryColor;
      case 'dark':
        return styles.darkColor;
      case 'primary':
        return styles.primaryColor;
      default:
        return styles.primaryColor;
    }
  };

  return (
    <TouchableOpacity
      style={[
        disabled === true ? styles.disableBtnOpacity : '',
        buttonMood(color),
        {height: size, width: size, borderRadius: size},
        styles.Btn,
        styles.shadow,
      ]}
      onPress={action}
      disabled={disabled}>
      <Icon
        name={icon}
        width={iconSize}
        height={iconSize}
        fill={
          // color === 'secondary'
          //   ? AppStyles.icon_color_2
          //   : 
            AppStyles.icon_color_1
        }></Icon>
    </TouchableOpacity>
  );
};

RoundButton.defaultProps = {
  color: 'primary',
  size: 40,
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
  primaryColor: {
    backgroundColor: AppStyles.button_primary,
    borderColor: AppStyles.button_primary,
  },
  secondaryColor: {
    backgroundColor: AppStyles.button_secondary,
  },
  warningColor: {
    backgroundColor: AppStyles.button_warning,
  },
  darkColor: {
    backgroundColor: AppStyles.button_dark,
  },
  successColor: {
    backgroundColor: AppStyles.button_success,
  },
  Btn: {
    justifyContent:'center',
    alignItems: 'center',
  },
  disableBtnOpacity: {
    opacity: AppStyles.disabled_opacity,
  },
});

export default RoundButton;
