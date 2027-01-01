// @flow
import * as React from 'react';
import {View, Animated} from 'react-native';
import style from './style';
import getTestId from 'src/util/getTestId';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  style?: any,
  fillerColor: string,
  percentage: any,
  unfilledColor: string,
};
export const ProgressBar = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const animation = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    let toVal = parseInt(props.percentage);
    toVal = isNaN(toVal) ? 0 : toVal;
    Animated.timing(animation, {
      toValue: parseInt(props.percentage),
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [props.percentage]);

  return (
    <View
      {...getTestId(`ProgressBar-${props.percentage}`)}
      style={[
        style.progressBarMainContainer,
        {
          width: '100%',
          backgroundColor:
            props.unfilledColor || AppStylesV2.background_light_10,
        },
        props.style,
      ]}>
      <Animated.View
        style={[
          style.progressBar,
          {
            backgroundColor: props.fillerColor || AppStylesV2.background_light,
            width: animation.interpolate({
              inputRange: [0, 100],
              outputRange: ['0%', '100%'],
              extrapolate: 'clamp',
            }),
          },
        ]}
      />
    </View>
  );
};
