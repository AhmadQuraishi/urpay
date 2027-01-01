import * as React from 'react';
import {Animated} from 'react-native';

import CardCell from './cardCell';
import GeneralCell from './generalCell';

const AnimatedCell = (props) => {
  const firstTime = React.useRef(true);
  const scale = React.useRef(new Animated.Value(1)).current;
  const {modeConfig, isCardCell} = props;

  const minScale = modeConfig?.minScale || 1 - 16 / props.itemWidth;
  const duration = firstTime.current ? 0 : 256 || modeConfig?.duration;
  firstTime.current = false;

  const Component = isCardCell ? CardCell : GeneralCell;

  return (
    <Component
      {...props}
      duration={duration}
      scale={scale}
      minScale={minScale}
    />
  );
};

export default React.memo(AnimatedCell);
