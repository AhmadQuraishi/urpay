import * as React from 'react';
import {useMemo, memo} from 'react';
import {Animated} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useStyle} from 'src/Theme/useStyle';
import style from './style';

interface SliderHandleProps {
  onHandleMoved: (transitionAmount: number) => void;
  onHandleReleased: () => void;
}

const SliderHandle: React.FC<SliderHandleProps> = ({
  onHandleMoved,
  onHandleReleased,
}) => {
  const stylesResult = useStyle(style);

  // RNGH gesture so a touch starting on the handle is owned by the slider in
  // every direction and never bubbles to the parent sheet's drag-to-close.
  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .runOnJS(true)
        .onUpdate((event) => {
          onHandleMoved(event.translationX);
        })
        .onFinalize(() => {
          onHandleReleased();
        }),
    [onHandleMoved, onHandleReleased]
  );

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={stylesResult.sliderHandle} />
    </GestureDetector>
  );
};

export default memo(SliderHandle);

