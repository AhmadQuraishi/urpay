//@flow

import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

import {Platform} from 'react-native';
import {useAnimatedKeyboard, useAnimatedStyle} from 'react-native-reanimated';

export const useKeyboardHeight = (): ViewStyle => {
  const keyboard = useAnimatedKeyboard();
  const translateStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY:
            -keyboard.height.value * (Platform.OS === 'ios' ? 0.75 : 0.35),
        },
      ],
    };
  });

  return translateStyle;
};
