import * as React from 'react';
import {Animated, I18nManager, Platform} from 'react-native';

import styles from 'src/components/Reanimated.Carousel/carousel.style';
import getTestId from 'src/util/getTestId';
import {useMemo} from 'react';
const CardCell = (props) => {
  const {
    data,
    scrollX,
    minScale,
    index,
    itemHeight,
    itemWidth,
    renderItem,
    item,
    accessibilityLabel,
    testID,
    width,
    parallaxCardPropVerticalOffset = 30,
  } = props;
  const inputRange = useMemo(() => {
    const contentSize = data.length * itemWidth + width - itemWidth;
    const isIOS = Platform.OS === 'ios';
    const newIndex =
      I18nManager.isRTL && !isIOS
        ? Math.round(contentSize / itemWidth) - 2 - index
        : index;

    return [
      (newIndex - 1) * itemWidth,
      newIndex * itemWidth,
      (newIndex + 1) * itemWidth,
    ];
  }, [data.length, index, itemWidth, width]);
  const scale = scrollX.interpolate({
    inputRange,
    outputRange: [minScale, 1.12, minScale],
    extrapolate: 'clamp',
  });

  const translateY = scrollX.interpolate({
    inputRange,
    outputRange: [
      parallaxCardPropVerticalOffset,
      0,
      parallaxCardPropVerticalOffset,
    ],
    extrapolate: 'clamp',
  });

  const space = (width - itemWidth) / 2;

  return (
    <Animated.View
      {...getTestId(
        (accessibilityLabel || testID)?.replace?.('testID-', '') + '.' + index
      )}
      style={[
        styles(props).animatedCell,
        {
          width: itemWidth,
          height: itemHeight,
          marginLeft: index === 0 ? space : 0,
          marginRight: index === data.length - 1 ? space : 0,
          transform: [{scale}, {translateY}],
        },
      ]}>
      {renderItem({item, index})}
    </Animated.View>
  );
};

export default CardCell;
