// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Animated} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './style';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  style?: any,
  startColor: string,
  endColor: string,
  percentage: any,
  unfilledColor: string,
};
export const ProgressBar = (props: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const animation = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(animation, {
      toValue: parseInt(props.percentage),
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [props.percentage]);

  return (
    <LinearGradient
      {...getTestId('LinearGradient.0bc35a94-9bec-45ee-a7a5-e497f25978f7')}
      colors={[
        props.startColor || AppStylesV2.gradiant_color_2[0],
        props.endColor || AppStylesV2.gradiant_color_2[1],
      ]}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      style={[
        style.mainContainer,
        {
          width: '100%',
        },
        props.style,
      ]}>
      <Animated.View
        {...getTestId('Animated.View.4dc65822-035d-4ff2-af23-e82bd8ac6a34')}
        style={[
          style.progressBar,
          {
            backgroundColor: props.unfilledColor,
            width: animation.interpolate({
              inputRange: [0, 100],
              outputRange: ['100%', '0%'],
            }),
          },
        ]}
      />
    </LinearGradient>
  );
};
