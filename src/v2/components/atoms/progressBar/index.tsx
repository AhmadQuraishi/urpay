import React, {useMemo} from 'react';
import {DimensionValue, StyleProp, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import View from '../view';
import styles from './styles';

export interface IProgressBarProps {
  // Filled fraction, 0–100 (clamped; non-finite values render as 0).
  percentage: number;
  // Solid fill color; ignored when `gradientColors` is provided.
  fillColor?: string;
  // Two-stop horizontal gradient fill (start → end); overrides `fillColor`.
  gradientColors?: [string, string];
  // Unfilled track color.
  trackColor?: string;
  height?: number;
  style?: StyleProp<ViewStyle>;
}

const clampPercent = (value: number): number => {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(100, Math.max(0, value));
};

const ProgressBar: React.FC<IProgressBarProps> = ({
  percentage,
  fillColor,
  gradientColors,
  trackColor,
  height = 8,
  style,
}) => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const radius = height / 2;

  const trackStyle = useMemo(
    () => [
      viewStyle.track,
      {
        height,
        borderRadius: radius,
        backgroundColor: trackColor || AppStylesV2.border_default,
      },
      style,
    ],
    [viewStyle.track, height, radius, trackColor, AppStylesV2.border_default, style]
  );

  const fillStyle = useMemo(
    () => ({
      width: `${clampPercent(percentage)}%` as DimensionValue,
      height: '100%' as DimensionValue,
      borderRadius: radius,
    }),
    [percentage, radius]
  );

  return (
    <View style={trackStyle}>
      {gradientColors ? (
        <LinearGradient
          colors={gradientColors}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={fillStyle}
        />
      ) : (
        <View
          style={[
            fillStyle,
            {backgroundColor: fillColor || AppStylesV2.background_accent},
          ]}
        />
      )}
    </View>
  );
};

export default React.memo(ProgressBar);
