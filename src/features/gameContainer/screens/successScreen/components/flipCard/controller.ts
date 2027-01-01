import {useEffect, useRef, useState} from 'react';
import {Animated} from 'react-native';

type Props = {
  clickable?: boolean;
  duration?: number;
};
const useController = ({clickable, duration}: Props) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const [flipped, setFlipped] = useState(false);

  const frontInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const flipCard = () => {
    if (flipped) {
      Animated.spring(animatedValue, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.spring(animatedValue, {
        toValue: 180,
        useNativeDriver: true,
      }).start();
    }
    setFlipped(!flipped);
  };

  useEffect(() => {
    console.log(clickable);
    if (clickable === false) {
      setTimeout(() => {
        Animated.spring(animatedValue, {
          toValue: 180,
          useNativeDriver: true,
        }).start();
        setFlipped(!flipped);
      }, duration ?? 2000);
    }
  }, []);
  return {
    frontInterpolate,
    backInterpolate,
    flipCard,
  };
};

export default useController;
