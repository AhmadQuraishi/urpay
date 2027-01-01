import * as React from 'react';
import {useCallback, useEffect} from 'react';
import {Animated} from 'react-native';

import getTestId from 'urpay/utils/getTestId';

import styles from '../carousel.style';

const GeneralCell = (props) => {
  const anim = React.useRef(new Animated.Value(1)).current;
  const {
    minScale,
    duration,
    item,
    index,
    renderItem,
    selectedIndex,
    accessibilityLabel,
    testID,
  } = props;

  useEffect(
    useCallback(() => {
      anim.stopAnimation();
      Animated.timing(anim, {
        toValue: index == selectedIndex ? 1.0 : minScale,
        duration,
        useNativeDriver: true,
      }).start();
    }),
    [selectedIndex]
  );

  return (
    <Animated.View
      {...getTestId(
        (accessibilityLabel || testID)?.replace?.('testID-', '') + '.' + index
      )}
      style={[
        styles(props).animatedCell,
        {
          transform: [{scale: anim}],
        },
      ]}>
      {renderItem({item, index})}
    </Animated.View>
  );
};

export default React.memo(GeneralCell);
