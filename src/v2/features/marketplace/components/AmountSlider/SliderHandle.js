// @flow

import * as React from 'react';
import {PanResponder, Animated} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
const SliderHandle = ({
  onHandleMoved,
  onHandleReleased,
}: {
  onHandleMoved: (transitionAmount: number) => void,
  onHandleReleased: () => void,
}): React$Element<React.AbstractComponent<any, any>, mixed> => {
  const styles = useStyle(style);
  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        onHandleMoved(gestureState.dx);
      },
      onPanResponderRelease: () => {
        onHandleReleased();
      },
    }),
  ).current;

  return (
    <Animated.View {...panResponder.panHandlers} style={styles.sliderHandle} />
  );
};

export default SliderHandle;
