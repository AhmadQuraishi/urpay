// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Animated} from 'react-native';
import styles from './indicator.style';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  isActive: boolean,
};
export const IndicatorItem = (props: Props) => {
  const style = useStyle(styles);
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
      {...getTestId('Animated.View.f3391501-c6b2-4f1f-a523-8c3ccc2b0cbb')}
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
            outputRange: [12, 32],
          }),
        },
      ]}
    />
  );
};
