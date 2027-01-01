import * as React from 'react';
import { View, Animated } from 'react-native';
import styles from './style';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  activeIndex: number;
  width?: number;
  indicatorColor: string;
  length: number;
  indicatorItemColor: string;
  containerStyle?: Object;
};

type IndicatorItemProps = {
  index: number;
  isActive: boolean;
  indicatorItemColor: string;
  itemStyle: Object;
};

const IndicatorItem = ({
  index,
  isActive,
  indicatorItemColor,
  itemStyle,
}: IndicatorItemProps) => {
  const animationRef = React.useRef(
    new Animated.Value(isActive ? 1 : 0)
  ).current;

  React.useEffect(() => {
    Animated.timing(animationRef, {
      toValue: isActive ? 1 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [isActive, animationRef]);

  return (
    <Animated.View
      key={index}
      style={[
        itemStyle,
        {
          backgroundColor: indicatorItemColor,
          opacity: animationRef.interpolate({
            inputRange: [0, 1],
            outputRange: [0.4, 1], // faded when inactive
          }),
          width: animationRef.interpolate({
            inputRange: [0, 1],
            outputRange: [6, 8], // small when inactive, larger when active
          }),
          height: animationRef.interpolate({
            inputRange: [0, 1],
            outputRange: [6, 8], // keep it circular
          }),
        },
      ]}
    />
  );
};

const Indicator = (props: Props) => {
  const style = useStyle(styles);

  const containerStyle = React.useMemo(() => {
    return [style.mainContainer, props.containerStyle];
  }, [style.mainContainer, props.containerStyle]);

  return (
    <View style={containerStyle}>
      {new Array(props.length).fill(null).map((_, index) => (
        <IndicatorItem
          key={index}
          index={index}
          isActive={props.activeIndex === index}
          indicatorItemColor={props.indicatorItemColor}
          itemStyle={style.item}
        />
      ))}
    </View>
  );
};

export default React.memo(Indicator);
