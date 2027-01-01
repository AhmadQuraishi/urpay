//@flow

import {useState, useCallback} from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';

type FlipAnimationHook = {
  isCardFlipped: boolean,
  handleFlipCard: () => void,
  frontAnimatedStyle: any,
  backAnimatedStyle: any,
};

export const useFlipAnimation = (): FlipAnimationHook => {
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const flipProgress = useSharedValue(0);

  const handleFlipCard = useCallback(() => {
    if (isCardFlipped) return;

    flipProgress.value = withTiming(
      1,
      {
        duration: 800,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      () => {
        runOnJS(setIsCardFlipped)(true);
      }
    );
  }, [isCardFlipped, flipProgress]);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      flipProgress.value,
      [0, 0.5, 1],
      [0, 90, 180],
      'clamp'
    );

    return {
      transform: [{perspective: 1000}, {rotateY: `${rotateY}deg`}],
      opacity: flipProgress.value >= 0.5 ? 0 : 1,
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      flipProgress.value,
      [0, 0.5, 1],
      [180, 270, 360],
      'clamp'
    );

    return {
      transform: [{perspective: 1000}, {rotateY: `${rotateY}deg`}],
      opacity: flipProgress.value >= 0.5 ? 1 : 0,
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
    };
  });

  return {isCardFlipped, handleFlipCard, frontAnimatedStyle, backAnimatedStyle};
};
