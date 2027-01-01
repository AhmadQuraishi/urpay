import * as React from 'react';
import {Animated, ViewStyle} from 'react-native';
import styles from './Indicator.style';
import {useStyle} from 'src/Theme/useStyle';

interface IndicatorItemV2Props {
  isActive: boolean;
  indicatorItemColor?: string;
  index: number;
}

export const IndicatorItemV2: React.FC<IndicatorItemV2Props> = ({
  isActive,
  indicatorItemColor,
  index,
}) => {
  const style = useStyle(styles);
  const animationRef = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(animationRef, {
      toValue: isActive ? 1 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [isActive]);

  const itemStyle: Animated.AnimatedProps<ViewStyle> = {
    ...style.item,
    height: 5,
    backgroundColor: indicatorItemColor,
    opacity: animationRef.interpolate({
      inputRange: [0, 1],
      outputRange: [0.5, 1],
    }),
    width: animationRef.interpolate({
      inputRange: [0, 1],
      outputRange: [15, 40],
    }),
  };

  return (
    <Animated.View
      
      style={itemStyle}
    />
  );
};
