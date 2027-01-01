// @flow
import * as React from 'react';
import {Animated, TouchableOpacity} from 'react-native';
import getTestId from 'src/util/getTestId';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import IconsV2 from '../IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {Radio_Button} from '../InputFieldsV2/RadioButton/radioButton';

type Props = {
  color?: string,
  size?: number,
  isActive: boolean,
  onClick: () => Promise<void> | void,
  isDisabled?: boolean,
  style?: ViewStyle,
  rounded?: boolean,
  index?: number,
};
export const CheckBoxV2 = ({size = 20, isDisabled = false, ...props}: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const animationRef = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (props.isActive === true) {
      Animated.spring(animationRef, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.spring(animationRef, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    }
  }, [props.isActive]);

  return props.rounded ? (
    <Radio_Button
      index={props.index}
      isDisabled={isDisabled}
      key={props.index}
      size={size}
      isSelected={props.isActive}
      label={props.index}
      onPress={props.onClick}
      id={props.index}
    />
  ) : (
    <TouchableOpacity
      {...getTestId(`check-box-${props.index || 'main'}`)}
      onPress={props.onClick}
      disabled={isDisabled}
      style={[
        {
          borderRadius: 5,
          width: size,
          height: size,
          borderColor: props.color || AppStylesV2.border_action,
          borderWidth: props.isActive ? 0 : 1,
        },
        props.style,
      ]}>
      <Animated.View
        style={[
          {
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 5,
            width: size,
            height: size,
            backgroundColor: AppStylesV2.content_action_light,
            transform: [{scale: animationRef}],
          },
          props.style,
        ]}>
        <IconsV2
          name="TickMark"
          fill={AppStylesV2.content_inverted}
          width={size ? size / 1.5 : undefined}
          height={size ? size / 1.5 : undefined}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};
