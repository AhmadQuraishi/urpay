// @flow

import * as React from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import IconsV2 from 'src/components/IconsV2';
import {TextV2} from 'urpay/components';
import styles from './styles';
import type {ButtonLeftIconProps} from './types';
import {useTheme} from 'src/Theme/useTheme';

const ButtonLeftIcon = ({
  onPress,
  text,
  icon,
  iconSize = 21,
  iconFill,
  textSize = '14',
  bgColor,
  containerStyles,
}: ButtonLeftIconProps): React.Node => {
  const {AppStylesV2} = useTheme();
  return (
    <TouchableOpacity
      
      style={[
        styles.button,
        {backgroundColor: bgColor || AppStylesV2.button_primary},
        containerStyles,
      ]}
      onPress={onPress}>
      <IconsV2
        
        name={icon}
        width={iconSize}
        height={iconSize}
        fill={iconFill || AppStylesV2.content_inverted}
      />
      <TextV2
        
        size={textSize}
        color={AppStylesV2.content_inverted}>
        {text}
      </TextV2>
    </TouchableOpacity>
  );
};

export default ButtonLeftIcon;
