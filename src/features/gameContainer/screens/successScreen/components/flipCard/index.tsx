import React from 'react';
import {Animated, TouchableWithoutFeedback, View} from 'react-native';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';

type Props = {
  clickable?: boolean;
  duration?: number;
  front: JSX.Element;
  back: JSX.Element;
  height?: number;
  width?: number;
};
const FlipCard = ({clickable, front, back, duration, height, width}: Props) => {
  const {frontInterpolate, backInterpolate, flipCard} = useController({
    clickable,
    duration,
  });
  const style = useStyle(styles);

  return (
    <TouchableWithoutFeedback
      onPress={clickable === false ? () => {} : flipCard}>
      <View
        style={[style.container, {height: height || 300, width: width || 300}]}>
        <Animated.View
          style={[style.card, {transform: [{rotateY: frontInterpolate}]}]}>
          {front}
        </Animated.View>
        <Animated.View
          style={[
            style.card,
            style.cardBack,
            {transform: [{rotateY: backInterpolate}]},
          ]}>
          {back}
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default FlipCard;
