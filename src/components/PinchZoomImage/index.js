//@flow

import React, {useEffect} from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDecay,
  withTiming,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import IconsV2 from '../../components/IconsV2';
import {useStyle} from 'src/Theme/useStyle';

type PinchOptions = {
  toScale: number,
  fromScale: number,
  origin: {x: number, y: number},
  delta: {x: number, y: number},
  offset: {x: number, y: number},
};

const config = {duration: 200, easing: Easing.linear};
const MAX_SCALE = 3;
const MIN_SCALE = 0.95;

export const PinchZoomImage = ({image}) => {
  const {width, height} = useWindowDimensions();
  const imageWidth = useSharedValue<number>(0);
  const imageHeight = useSharedValue<number>(0);

  const scale = useSharedValue<number>(MIN_SCALE);
  const scaleOffset = useSharedValue<number>(1);
  const styles = useStyle(style);

  const translateX = useSharedValue<number>(0);
  const translateY = useSharedValue<number>(0);
  const translateXOffset = useSharedValue<number>(0);
  const translateYOffset = useSharedValue<number>(0);

  const originX = useSharedValue<number>(0);
  const originY = useSharedValue<number>(0);

  const pinchTransform = ({toScale, fromScale, delta, origin, offset}) => {
    'worklet';

    const fromPinchX = -1 * (origin.x * fromScale - origin.x);
    const fromPinchY = -1 * (origin.y * fromScale - origin.y);
    const toPinchX = -1 * (origin.x * toScale - origin.x);
    const toPinchY = -1 * (origin.y * toScale - origin.y);

    const x = offset.x + toPinchX - fromPinchX + delta.x;
    const y = offset.y + toPinchY - fromPinchY + delta.y;
    return {x, y};
  };

  const clamp = (lowerBound, upperBound, value) => {
    'worklet';
    return Math.max(lowerBound, Math.min(value, upperBound));
  };

  const friction = (fraction) => {
    'worklet';
    return 0.75 * Math.pow(1 - fraction * fraction, 2);
  };

  const boundaries = useDerivedValue(() => {
    const offsetX = Math.max(0, imageWidth.value * scale.value - width) / 2;
    const offsetY = Math.max(0, imageHeight.value * scale.value - height) / 2;

    return {x: offsetX, y: offsetY};
  }, [scale, imageWidth, imageHeight, width, height]);

  const isPinchActive = useSharedValue<boolean>(false);
  const pinch = Gesture.Pinch()
    .onStart((e) => {
      'worklet';
      isPinchActive.value = true;
      const focalXRelativeToImage = e.focalX - width / 2 - translateX.value;
      const focalYRelativeToImage = e.focalY - height / 2 - translateY.value;

      originX.value = focalXRelativeToImage / scale.value;
      originY.value = focalYRelativeToImage / scale.value;

      translateXOffset.value = translateX.value;
      translateYOffset.value = translateY.value;
      scaleOffset.value = scale.value;
    })
    .onUpdate((e) => {
      'worklet';
      const toScale = clamp(MIN_SCALE, MAX_SCALE, e.scale * scaleOffset.value);
      const deltaX = e.focalX - imageWidth.value / 2 - originX.value;
      const deltaY = e.focalY - imageHeight.value / 2 - originY.value;

      const {x: toX, y: toY} = pinchTransform({
        toScale: toScale,
        fromScale: scaleOffset.value,
        origin: {x: originX.value, y: originY.value},
        offset: {x: translateXOffset.value, y: translateYOffset.value},
        delta: {x: deltaX, y: deltaY},
      });

      const boundX = Math.max(0, imageWidth.value * toScale - width) / 2;
      const boundY = Math.max(0, imageHeight.value * toScale - height) / 2;

      translateX.value = clamp(-1 * boundX, boundX, toX);
      translateY.value = clamp(-1 * boundY, boundY, toY);
      scale.value = toScale;
    })
    .onEnd(() => {
      'worklet';
      isPinchActive.value = false;

      if (scale.value !== MIN_SCALE) {
        scale.value = withTiming(MIN_SCALE, config);
        translateX.value = withTiming(0, config);
        translateY.value = withTiming(0, config);
      }
    });

  const isWithinBoundX = useSharedValue<boolean>(true);
  const isWithinBoundY = useSharedValue<boolean>(true);
  const pan = Gesture.Pan()
    .maxPointers(1)
    .onStart((_) => {
      'worklet';
      cancelAnimation(translateX);
      cancelAnimation(translateY);

      translateXOffset.value = translateX.value;
      translateYOffset.value = translateY.value;
    })
    .onChange(({translationX, translationY, changeX, changeY}) => {
      'worklet';
      const toX = translateXOffset.value + translationX;
      const toY = translateYOffset.value + translationY;

      const {x: boundX, y: boundY} = boundaries.value;
      isWithinBoundX.value = toX >= -1 * boundX && toX <= boundX;
      isWithinBoundY.value = toY >= -1 * boundY && toY <= boundY;

      if (isWithinBoundX.value) {
        translateX.value = clamp(-1 * boundX, boundX, toX);
      } else {
        if (imageWidth.value * scale.value < width) {
          translateX.value = clamp(-1 * boundX, boundX, toX);
        } else {
          const fraction = (Math.abs(toX) - boundX) / width;
          const frictionX = friction(clamp(0, 1, fraction));
          translateX.value += changeX * frictionX;
        }
      }

      if (isWithinBoundY.value) {
        translateY.value = clamp(-1 * boundY, boundY, toY);
      } else {
        if (imageHeight.value * scale.value < height) {
          translateY.value = clamp(-1 * boundY, boundY, toY);
        } else {
          const fraction = (Math.abs(toY) - boundY) / width;
          const frictionY = friction(clamp(0, 1, fraction));
          translateY.value += changeY * frictionY;
        }
      }
    })
    .onEnd(({velocityX, velocityY}) => {
      'worklet';
      const {x: boundX, y: boundY} = boundaries.value;
      const toX = clamp(-1 * boundX, boundX, translateX.value);
      const toY = clamp(-1 * boundY, boundY, translateY.value);

      translateX.value = isWithinBoundX.value
        ? withDecay({velocity: velocityX / 2, clamp: [-1 * boundX, boundX]})
        : withTiming(toX, config);

      translateY.value = isWithinBoundY.value
        ? withDecay({velocity: velocityY / 2, clamp: [-1 * boundY, boundY]})
        : withTiming(toY, config);
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .maxDuration(250)
    .onStart((_) => {
      'worklet';
      translateXOffset.value = translateX.value;
      translateYOffset.value = translateY.value;
    })
    .onEnd((e) => {
      'worklet';
      if (isPinchActive.value) {
        return;
      }

      if (scale.value > 2) {
        translateX.value = withTiming(0);
        translateY.value = withTiming(0);
        scale.value = withTiming(MIN_SCALE);
        return;
      }

      const originX = e.x - imageWidth.value / 2;
      const originY = e.y - imageHeight.value / 2;
      const highestScreenDimension = Math.max(width, height);
      const highestImageDimension = Math.max(
        imageWidth.value,
        imageHeight.value
      );

      const tapOrigin = width > height ? originX : originY;
      const toScale =
        ((highestScreenDimension + Math.abs(tapOrigin)) /
          highestImageDimension) *
        2;

      const {x, y} = pinchTransform({
        fromScale: scale.value,
        toScale,
        origin: {x: originX, y: originY},
        offset: {x: translateXOffset.value, y: translateYOffset.value},
        delta: {x: 0, y: 0},
      });

      const boundX = Math.max(0, (imageWidth.value * toScale - width) / 2);
      const boundY = Math.max(0, (imageHeight.value * toScale - height) / 2);

      translateX.value = withTiming(clamp(-boundX, boundX, x));
      translateY.value = withTiming(clamp(-boundY, boundY, y));
      scale.value = withTiming(toScale);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    width: imageWidth.value,
    height: imageHeight.value,
    transform: [
      {translateX: translateX.value},
      {translateY: translateY.value},
      {scale: scale.value},
    ],
  }));

  useEffect(() => {
    Image.getSize(
      image,
      (w, h) => {
        const aspectRatio = w / h;
        const screenAspectRatio = width / height;
        const initialZoom = MIN_SCALE;

        if (aspectRatio > screenAspectRatio) {
          imageWidth.value = width * initialZoom;
          imageHeight.value = (width / aspectRatio) * initialZoom;
        } else {
          imageHeight.value = height * initialZoom;
          imageWidth.value = height * aspectRatio * initialZoom;
        }

        scale.value = withTiming(initialZoom, config);
        translateX.value = withTiming(0, config);
        translateY.value = withTiming(0, config);
      },
      (e) => console.log(e)
    );
  }, [width, height]);

  const handleZoomOut = () => {
    scale.value = withTiming(
      clamp(MIN_SCALE, MAX_SCALE, scale.value - 0.5),
      config
    );
  };

  const handleZoomIn = () => {
    scale.value = withTiming(
      clamp(MIN_SCALE, MAX_SCALE, scale.value + 0.5),
      config
    );
  };

  return (
    <View style={styles.root}>
      <GestureDetector gesture={Gesture.Race(pan, pinch, doubleTap)}>
        <Animated.Image
          style={animatedStyle}
          source={{uri: image}}
          resizeMethod="scale"
        />
      </GestureDetector>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={handleZoomOut}>
          <IconsV2 name="SearchZoomOut" width={24} height={24} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonContainer} onPress={handleZoomIn}>
          <IconsV2 name="SearchZoomIn" width={24} height={24} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    buttonContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 56,
      width: 56,
      height: 56,
      backgroundColor: AppStylesV2.header_icon_background,
    },
    buttonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      position: 'absolute',
      bottom: 20,
      zIndex: 1,
    },
    root: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: `${AppStylesV2.border_dark}50`,
      borderRadius: 20,
    },
  });
