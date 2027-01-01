// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, Animated, TouchableWithoutFeedback} from 'react-native';
import style from './style';
import Text from '../../Text';
import Icon from '../../Icons';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  id: string,
  isSelected: boolean,
  onPress(id: string): void,
  label: string,
  size?: number,
  color: string,
  style?: any,
  icon?: {
    name: string,
  },
  radioFill?: any,
  radioBorder?: any,
};
export const RadioButton_Item = ({size = 25, ...props}: Props): * => {
  const {AppStylesV2} = useTheme();
  const animationRef = React.useRef(new Animated.Value(0)).current;
  const mainSize = React.useRef(size).current;
  const smallSize = React.useRef(size - 10).current;

  React.useEffect(() => {
    Animated.timing(animationRef, {
      toValue: props.isSelected ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [props.isSelected]);

  return (
    <TouchableWithoutFeedback
      {...getTestId(
        'TouchableWithoutFeedback.ded537ac-a1d6-4833-b87d-79d0a2de2b90'
      )}
      onPress={props.onPress.bind(this, props.id)}
      hitSlop={{top: 10, bottom: 10}}>
      <View
        {...getTestId('View.6357f60b-c677-43c2-acbd-eb62042ce781')}
        style={[
          {flexDirection: 'row', alignItems: 'center', marginBottom: 15},
          props.style,
        ]}>
        <View
          {...getTestId('View.e020b189-a24b-4ba3-861a-cd510393d5ed')}
          style={[
            style.mainItemContainer,
            {
              height: size,
              width: size,
              borderColor: props.icon
                ? props.color
                : AppStylesV2.border_default,
              borderRadius: size / 2,
              borderWidth: props.icon ? 3 : 1,
              alignItems: 'center',
              justifyContent: 'center',
            },
            props.radioBorder,
          ]}>
          <Animated.View
            {...getTestId('Animated.View.abf7f1f8-c56b-4173-ae70-494cfedf1458')}
            style={[
              props.icon
                ? {
                    width: smallSize,
                    height: smallSize,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }
                : {
                    width: smallSize,
                    height: smallSize,
                    borderRadius: smallSize / 2,
                    backgroundColor:
                      props.color || AppStylesV2.background_action,
                  },
              {
                transform: [{scale: animationRef}],
              },
              props.radioFill,
            ]}>
            {props.icon && (
              <Icon
                {...getTestId('Icon.45a27ff3-ae90-4f82-b3cf-d0ab5f23fe69')}
                name={props.icon.name}
                fill={props.color || AppStylesV2.content_action}
                width={size / 2}
                height={size / 2}
              />
            )}
          </Animated.View>
        </View>
        <Text
          {...getTestId('Text.445e087f-a36a-4a2c-9470-63165d9a8b2b')}
          size={size * 0.2}
          style={{marginLeft: 5}}>
          {props.label}
        </Text>
      </View>
    </TouchableWithoutFeedback>
  );
};
