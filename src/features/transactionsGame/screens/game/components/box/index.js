//@flow
import * as React from 'react';
import {View} from 'react-native';
import Animated from 'react-native-reanimated';
import LottieView from 'lottie-react-native';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

import Icon from 'src/components/IconsV2';
import {StrokeText} from 'src/features/eidAlFitrGame2025/components/StrokeText';
import {GAME_TYPE} from 'src/features/transactionsGame/util/constants';

import styles from './styles';
import {useController} from './useController';
import type {Props} from './types';

const Glow = ({style}: {style: ViewStyle}) => {
  return [1, 2].map((_, i) => (
    <Animated.View key={i} style={[styles.glow, style]} />
  ));
};

export const Box = (props: Props): React.Node => {
  const {selectedBox, gameType} = props;

  const {
    config,
    boxValue,
    evaluatedValue,
    lottieRef,
    glowStyle,
    percentageStyle,
    animatedStyle,
    onAnimationFinish,
  } = useController(props);

  return (
    <Animated.View style={[styles.box, animatedStyle]}>
      {!!selectedBox && <Glow style={glowStyle} />}
      <View style={styles.lottieContainer}>
        <LottieView
          onAnimationFinish={onAnimationFinish}
          ref={lottieRef}
          source={config.source}
          autoPlay={false}
          loop={false}
          style={styles.lottie}
        />
        <Animated.View style={[styles.percentage, percentageStyle]}>
          {gameType === GAME_TYPE.PRIZE && Number(evaluatedValue) !== 0 && (
            <Icon
              name={'SARSymbol'}
              width={16}
              height={16}
              style={styles.amount}
            />
          )}
          <StrokeText
            withShadow={false}
            style={styles.text}
            colorStroke="black"
            strokeWidth={2}
            width={boxValue.length * 12}
            height={30}
            textAnchor="middle">
            {boxValue}
          </StrokeText>
        </Animated.View>
      </View>
    </Animated.View>
  );
};
