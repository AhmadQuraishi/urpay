// @flow
import React, {useEffect, useRef, useState} from 'react';
import {Animated, LayoutChangeEvent, View, ColorValue} from 'react-native';
import {
  PanGestureHandler,
  GestureEvent,
  PanGestureHandlerEventPayload,
} from 'react-native-gesture-handler';
import {getScreenWidth} from 'src/util/dimensionsUtil';
import languageUtil from 'urpay/utils/languageUtil';
import {styles} from './styles';
import {AppStylesV2} from '../../AppV2.style.ts';

const SwipeableScaleRow = ({
  children,
  containerColor,
  leftComponent,
}: {
  children: JSX.Element,
  containerColor?: ColorValue,
  leftComponent?: () => JSX.Element,
}) => {
  const animation = useRef(new Animated.Value(getScreenWidth())).current;
  const [swipeBegone, setSwipeBegone] = useState(false);
  const [stopAnimation, setStopAnimation] = useState(false);
  const [maxWidth, setMaxWidth] = useState(0);
  const [minWidth, setMinWidth] = useState(0);
  const [currentWidth, setCurrentWidth] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [threshold, setThreshold] = useState<'left' | 'right' | 'none'>('none');
  const quarterPercentage = 0.2;
  const itemSize = currentWidth * quarterPercentage;
  const itemCenter = maxWidth - itemSize / 2;

  useEffect(() => {
    if (stopAnimation) {
      let toValue = direction === 'left' ? minWidth : maxWidth;
      if (languageUtil.isRTL()) {
        toValue = direction === 'left' ? maxWidth : minWidth;
      }
      Animated.timing(animation, {
        toValue: toValue,
        duration: 500,
        useNativeDriver: false,
      }).start(() => setStopAnimation(false));
    }
  }, [stopAnimation]);
  useEffect(() => {
    if (
      Number(animation) < itemCenter &&
      direction === 'right' &&
      threshold !== 'right'
    ) {
      setThreshold('right');
      setStopAnimation(true);
    } else if (
      Number(animation) < itemCenter &&
      direction === 'left' &&
      threshold !== 'left'
    ) {
      setThreshold('left');
      setStopAnimation(true);
    }
  }, [animation]);
  const onGestureEvent = (e: GestureEvent<PanGestureHandlerEventPayload>) => {
    const isLeft = e.nativeEvent.translationX < 0;
    const translationX = e.nativeEvent.x;
    setDirection(isLeft ? 'left' : 'right');

    if (!swipeBegone) {
      setSwipeBegone(true);
    } else {
      if (!stopAnimation) {
        animation.setValue(translationX);
      }
    }
  };
  const onGestureEventRTL = (
    e: GestureEvent<PanGestureHandlerEventPayload>
  ) => {
    const isRight = e.nativeEvent.translationX > 0;
    const translationX = e.nativeEvent.x;
    const positiveTransX = translationX > 0 ? translationX : -1 * translationX;
    setDirection(isRight ? 'right' : 'left');
    if (!swipeBegone) {
      setSwipeBegone(true);
    } else if (!stopAnimation) {
      animation.setValue(
        isRight ? currentWidth - positiveTransX : currentWidth + positiveTransX
      );
    }
  };
  const onLayout = (event: LayoutChangeEvent) => {
    const {width} = event.nativeEvent.layout;
    setCurrentWidth(width);
    if (!swipeBegone) {
      animation.setValue(width);
      setMaxWidth(width);
      setMinWidth(width - width * quarterPercentage);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: containerColor,
        borderRadius: AppStylesV2.border_radius,
        flexDirection: 'row',
        overflow: 'hidden',
      }}>
      <PanGestureHandler
        style={styles.container}
        onGestureEvent={
          languageUtil.isRTL() ? onGestureEventRTL : onGestureEvent
        }
        onEnded={() => setStopAnimation(true)}
        activeOffsetX={[-30, 30]}
        activeOffsetY={[-30, 30]}>
        <Animated.View
          style={{
            width: animation,
            maxWidth: swipeBegone ? maxWidth : '100%',
            minWidth: minWidth,
          }}
          onLayout={onLayout}>
          {children}
        </Animated.View>
      </PanGestureHandler>
      <View style={{alignItems: 'center', justifyContent: 'center'}}>
        {leftComponent && leftComponent()}
      </View>
    </View>
  );
};

export default React.memo(SwipeableScaleRow);
