// @flow
import * as React from 'react';
import {Animated, TouchableOpacity} from 'react-native';
import Icon from '../IconsV2';
import style from './Button.Icon.style';
import getTestId from 'src/util/getTestId';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  icon: string;
  color: string;
  size: number;
  onPress: () => void;
  style?: any;
  buttonStyle?: boolean;
  disabled?: boolean;
};

export const Button_Icon = ({disabled = false, ...props}: Props) => {
  const styles = useStyle(style);
  return (
    <Animated.View style={props.style}>
      <TouchableOpacity
        {...getTestId(`${props.icon}`)}
        disabled={disabled}
        style={[
          {opacity: disabled ? 0.5 : null},
          props.buttonStyle && styles.buttonStyle,
        ]}
        onPress={props.onPress}
        hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
        <Icon
          name={props.icon}
          width={props.size}
          height={props.size}
          fill={props.color}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};
