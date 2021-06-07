// @flow
import * as React from 'react';
import {Animated, View} from 'react-native';
import style from './indicator.style';

type Props = {
  isActive: boolean,
};
export const IndicatorItem = (props: Props) => {
  const animationRef = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (props.isActive === true) {
      Animated.timing(animationRef, {
        toValue: 1,
        duration: 250,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(animationRef, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }).start();
    }
  }, [props.isActive]);

  return (
    <Animated.View
      style={[
        style.item,
        {
          height: 5,
          opacity: animationRef.interpolate({
            inputRange: [0, 1],
            outputRange: [0.5, 1],
          }),
          width: animationRef.interpolate({
            inputRange: [0, 1],
            outputRange: [5, 20],
          }),
        },
      ]}
    />
  );
};
