// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Animated, TouchableOpacity} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  isSelected: boolean,
  onPress(id: string): void,
  size?: number,
  disabled: boolean,
  color?: string,
};

export const Radio_Button = ({size = 20, type = 'outlined', disabled = false, ...props}: Props): * => {
  const {AppStylesV2} = useTheme();
  const animationRef = React.useRef(new Animated.Value(0)).current;
  const mainSize = React.useRef(size).current;
  const smallSize = React.useRef(size / 2).current;

  React.useEffect(() => {
    Animated.timing(animationRef, {
      toValue: props.isSelected ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [props.isSelected]);

  return (
    <TouchableOpacity
      {...getTestId(
        'TouchableOpacity.800b9a21-865f-4a24-b035-3ba5bb3826d1.' + props.index
      )}
      onPress={props.onPress.bind(this, props.id)}
      disabled={disabled}
      style={[
        {
          height: mainSize,
          width: mainSize,
          borderRadius: mainSize / 2,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: props.isSelected ? 0 : 2,
          backgroundColor: props.isSelected
            ? props.color || AppStylesV2.secondary_yellow
            : 'transparent',
          borderColor: AppStylesV2.content_paragraph,
        },
      ]}>
      <Animated.View
        {...getTestId(
          'Animated.View.d381bf9c-33dc-4fb7-bbdd-908d9eb6103a.' + props.index
        )}
        style={[
          {
            width: smallSize,
            height: smallSize,
            borderRadius: smallSize / 2,
            backgroundColor: props.isSelected
              ? AppStylesV2.content_inverted
              : props.color,
            transform: [{scale: animationRef}],
          },
        ]}
      />
    </TouchableOpacity>
  );
};
