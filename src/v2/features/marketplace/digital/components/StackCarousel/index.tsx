import {
  Animated,
  StyleSheet,
  ViewStyle,
  View,
  I18nManager,
  Easing,
  PanResponder,
  Dimensions,
} from 'react-native';
import React, {
  useRef,
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from 'react';
import {useStyle} from 'src/Theme/useStyle';

const SNAP_THRESHOLD = 50; // Define a threshold for snapping
const screenWidth = Dimensions.get('window').width;
const adjustmentFactor = I18nManager.isRTL ? -1 : 1;

interface StackCarouselProps<T = any> {
  data: T[];
  renderItem: ({item, index}: {item: T; index: number}) => React.ReactElement;
  style: ViewStyle;
  cellWidth: number;
  offset?: number;
  opacityInterval?: number;
  scaleInterval?: number;
  onSnapToItem?: (index: number) => void;
  widthDropShadow?: boolean;
  dropShadowStyles?: ViewStyle;
}

const StackCarousel = forwardRef(
  (
    {
      data,
      renderItem,
      style,
      cellWidth,
      offset = 8,
      opacityInterval = 0.1,
      scaleInterval = 0.05,
      widthDropShadow = false,
      dropShadowStyles,
      onSnapToItem,
    }: StackCarouselProps,
    ref
  ) => {
    const styles = useStyle(pageStyle);
    const [cardIndex, setCardIndex] = useState(0);
    const animatedValue = useRef(new Animated.Value(0));
    const cardIndexRef = useRef(cardIndex);
    const dataLength = useRef(data.length);

    const panResponder = useRef(
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) => {
          return Math.abs(gestureState.dx) > 10; // Start dragging after a small movement
        },
        onPanResponderMove: (_, gestureState) => {
          const {dx} = gestureState;
          const adjustedDx = adjustmentFactor * dx;

          if (cardIndexRef.current < dataLength.current - 1) {
            const newValue = Math.max(
              0,
              adjustedDx / screenWidth + cardIndexRef.current
            );
            animatedValue.current.setValue(newValue);
          }
        },
        onPanResponderRelease: (_, gestureState) => {
          const {dx} = gestureState;
          const adjustedDx = adjustmentFactor * dx;
          if (Math.abs(adjustedDx) > SNAP_THRESHOLD) {
            incrementCardIndex(adjustedDx > 0 ? 1 : -1);
          } else {
            Animated.spring(animatedValue.current, {
              toValue: cardIndexRef.current,
              useNativeDriver: false,
            }).start();
          }
        },
      })
    );

    useEffect(() => {
      cardIndexRef.current = cardIndex;
      animateValue();
    }, [cardIndex]);

    useEffect(() => {
      if (data?.length && data?.length !== dataLength.current) {
        dataLength.current = data?.length;
      }
    }, [data?.length]);

    const renderCell = ({item, index}: {item: any; index: number}) => {
      const cellAnimatedStyles = getCellAnimatedStyles(index);
      return (
        <Animated.View
          
          style={cellAnimatedStyles}>
          {renderItem({item, index})}
          {widthDropShadow && renderDropShadow(index)}
        </Animated.View>
      );
    };

    const getCellAnimatedStyles = (index: number) => {
      const keyframeLength = dataLength.current;
      if (dataLength.current < 2) {
        return {};
      }
      const inputRange = Array.from({length: keyframeLength}, (_, i) => i);

      const outputRange = Array.from({length: keyframeLength}, (_, i) => {
        return index < i
          ? adjustmentFactor * dataLength.current * screenWidth
          : adjustmentFactor * (-index * cellWidth + (index - i) * offset);
      });

      const scaleOutputRange = Array.from({length: keyframeLength}, (_, i) => {
        return 1 - Math.max((index - i) * scaleInterval, 0);
      });

      const opacityOutputRange = Array.from(
        {length: keyframeLength},
        (_, i) => {
          return 1 - Math.max((index - i) * opacityInterval, 0);
        }
      );

      const animatedStyles = {
        transform: [
          {
            translateX: animatedValue.current.interpolate({
              inputRange: inputRange,
              outputRange: outputRange,
            }),
          },
          {
            scaleY: animatedValue.current.interpolate({
              inputRange: inputRange,
              outputRange: scaleOutputRange,
            }),
          },
        ],
        opacity: widthDropShadow
          ? 1
          : animatedValue.current.interpolate({
              inputRange: inputRange,
              outputRange: opacityOutputRange,
            }),
        zIndex: 100 - index * 10,
      };

      return animatedStyles;
    };

    const renderDropShadow = (index: number) => {
      const dropShadowAnimatedStyles = getDropShadowAnimatedStyles(index);
      return (
        <Animated.View
          
          pointerEvents={'none'}
          style={[
            styles.dropShadow,
            dropShadowStyles,
            dropShadowAnimatedStyles,
          ]}
        />
      );
    };

    const getDropShadowAnimatedStyles = (index: number) => {
      const keyframeLength = dataLength.current;
      if (dataLength.current < 2) {
        return {opacity: 0};
      }
      const inputRange = Array.from({length: keyframeLength}, (_, i) => i);

      const opacityOutputRange = Array.from(
        {length: keyframeLength},
        (_, i) => {
          return Math.max((index - i) * opacityInterval, 0);
        }
      );

      const animatedStyles = {
        opacity: animatedValue.current.interpolate({
          inputRange: inputRange,
          outputRange: opacityOutputRange,
        }),
      };

      return animatedStyles;
    };

    const animateValue = () => {
      Animated.timing(animatedValue.current, {
        toValue: cardIndexRef.current,
        duration: 256,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start(() => {
        onSnapToItem?.(cardIndexRef.current);
      });
    };

    const incrementCardIndex = (valueToAdd: number) => {
      setCardIndex((prevCardIndex) => {
        const newCardIndex = prevCardIndex + valueToAdd;
        if (newCardIndex >= 0 && newCardIndex < dataLength.current) {
          return newCardIndex;
        }
        return prevCardIndex;
      });
    };

    const setCardIndexClamped = (newCardIndex: number) => {
      setCardIndex((prevCardIndex) => {
        if (newCardIndex >= 0 && newCardIndex < dataLength.current) {
          return newCardIndex;
        }
        return prevCardIndex;
      });
    };

    // Expose methods to the parent component
    useImperativeHandle(ref, () => ({
      setCardIndexClamped,
      incrementCardIndex,
    }));

    return (
      <View
        
        style={[styles.contentContainerStyles, style]}
        {...panResponder.current.panHandlers}>
        <View
          
          style={[styles.cellsHolder, {marginEnd: offset}]}>
          {data.map((item, index) => renderCell({item, index}))}
        </View>
      </View>
    );
  }
);

export default StackCarousel;

const pageStyle = (AppStylesV2) =>
  StyleSheet.create({
    cellsHolder: {
      flexDirection: 'row',
      maxWidth: '100%',
    },
    contentContainerStyles: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    dropShadow: {
      backgroundColor: AppStylesV2.background_dark,
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: '100%',
      borderRadius: 20,
    },
  });
