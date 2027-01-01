import * as React from 'react';
import {Animated, View} from 'react-native';
import styles from './Indicator.style';
import {IndicatorItemV2} from './IndicatorItemV2';
import {useStyle} from 'src/Theme/useStyle';

interface IndicatorV2Props {
  activeIndex: number;
  width: number;
  indicatorColor: string;
  animationVar: Animated.Value;
  length: number;
  indicatorItemColor: string;
}

export const IndicatorV2: React.FC<IndicatorV2Props> = ({
  activeIndex,
  length,
  indicatorItemColor,
}) => {
  const style = useStyle(styles);
  return (
    <View
      
      style={style.mainContainer}>
      {Array.from({length}, (_, index) => (
        <IndicatorItemV2
          
          {...({key: `IndicatorItemV2-${index}`} as {key: string})}
          index={index}
          isActive={activeIndex === index}
          indicatorItemColor={indicatorItemColor}
        />
      ))}
    </View>
  );
};
