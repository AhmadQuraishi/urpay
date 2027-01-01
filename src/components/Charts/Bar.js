
import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useRef} from 'react';
import {View, Animated} from 'react-native';
import {Easing} from 'react-native-reanimated';
import { useTheme } from 'src/Theme/useTheme';

type BarProps = {
  totalHeight: number,
  barHeight: number,
  barWidth: number,
  barMargin: number,
  barColor?: string,
  barStyle?: *,
  animationDuration?: number,
};

const Bar = (props: BarProps) => {
 const  { AppStylesV2 } = useTheme()
  const {
    totalHeight,
    barHeight,
    barWidth,
    barMargin,
    barColor,
    style,
    barStyle,
    animationDuration = 500,
  } = props;
  const chartHeight = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    startAnimation();
  }, []);

  // Bar chart animation
  const startAnimation = () => {
    chartHeight.setValue(0);
    Animated.timing(chartHeight, {
      toValue: barHeight,
      duration: animationDuration,
      useNativeDriver: false,
      easing: Easing.out(Easing.ease),
    }).start();
  };

  return (
    <View
      {...getTestId('View.ffe8cf75-bdc9-48b3-abf8-dba057674620')}
      style={[
        {
          height: totalHeight,
          width: barWidth,
          marginHorizontal: barMargin,
          justifyContent: 'flex-end',
        },
        style,
      ]}>
      <Animated.View
        {...getTestId('Animated.View.c73b2f20-c3d4-4b08-9257-d7a534e1d5f9')}
        style={[
          {
            width: barWidth,
            height: chartHeight,
            borderTopRightRadius: 6,
            borderTopLeftRadius: 6,
            backgroundColor: barColor || AppStylesV2.primary,
          },
          barStyle,
        ]}
      />
    </View>
  );
};

export default Bar;
