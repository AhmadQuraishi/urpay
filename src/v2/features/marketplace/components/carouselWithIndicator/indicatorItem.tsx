
import * as React from 'react';
import { Animated } from 'react-native';
import styles from './styles';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  isActive: boolean,
  indicatorItemColor?: string,
};
const IndicatorItem = (props: Props) => {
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
      
      style={[
        style.item,

        {
          height: 5,
          backgroundColor: props?.indicatorItemColor,
          opacity: animationRef.interpolate({
            inputRange: [0, 1],
            outputRange: [0.5, 1],
          }),
          width: animationRef.interpolate({
            inputRange: [0, 1],
            outputRange: [15, 40],
          }),
        },
      ]}
    />
  );
};


export default IndicatorItem;