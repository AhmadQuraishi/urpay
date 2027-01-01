
import * as React from 'react';
import { View } from 'react-native';
import styles from './styles';
import IndicatorItem from './indicatorItem';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  activeIndex: number,
  width?: number,
  indicatorColor: string,
  length: number,
  indicatorItemColor: string,
  containerStyle?: Object,
};
const Indicator = (props: Props) => {
  const style = useStyle(styles);

  return (
    <View
      style={[style.mainContainer, props.containerStyle]}>
      {new Array(props.length).fill(null).map((_, index) => (
        <IndicatorItem
          key={`IndicatorItem-${index}`}
          index={index}
          isActive={props.activeIndex === index}
          indicatorItemColor={props.indicatorItemColor}
        />
      ))}
    </View>
  );
};


export default Indicator;