// @flow
import React from 'react';
import {View, StyleSheet} from 'react-native';
import Svg, {Circle, G, Defs, LinearGradient, Stop} from 'react-native-svg';
import TextV2 from 'src/components/TextV2';
import {AppStylesV2} from 'src/AppV2.style';

type Props = {
  currentTime: number,
  skipAfter: number,
  size?: number,
};

function CountdownCircleTimer({currentTime, skipAfter, size = 60}: Props) {
  const remaining = Math.max(0, Math.ceil(skipAfter - currentTime));
  const progress = Math.min(1, currentTime / skipAfter);

  const radius = (size - 4) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          <LinearGradient
            id="progressGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%">
            <Stop
              offset="0%"
              stopColor={AppStylesV2.background_action}
              stopOpacity="1"
            />
            <Stop
              offset="100%"
              stopColor={AppStylesV2.background_action}
              stopOpacity="0.7"
            />
          </LinearGradient>
        </Defs>
        <G>
          {/* Background circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={AppStylesV2.light}
            strokeWidth={2}
            fill="none"
            opacity={0.3}
          />
          {/* Progress circle with gradient */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#progressGradient)"
            strokeWidth={2}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation={-90}
            originX={size / 2}
            originY={size / 2}
          />
        </G>
      </Svg>

      {/* Countdown number */}
      <View style={styles.textContainer}>
        <TextV2
          size={14}
          weight="bold"
          color={AppStylesV2.light}
          textAlign="center">
          {remaining}
        </TextV2>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default React.memo(CountdownCircleTimer);
