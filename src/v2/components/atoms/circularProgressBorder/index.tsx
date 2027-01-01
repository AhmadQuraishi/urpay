import React, { useMemo } from 'react';
import Svg, { Circle } from 'react-native-svg';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { AppStylesV2 } from 'src/AppV2.style';
import View from 'src/v2/components/atoms/view';

interface CircularProgressBorderProps {
  progress: number; // 0 to 1
  size?: number;
  strokeWidth?: number;
  color?: string;
  backgroundColor?: string;
  children: React.ReactNode;
  style?: any;
}

export const CircularProgressBorder: React.FC<CircularProgressBorderProps> = ({
  progress,
  size = 60,
  strokeWidth = 3,
  color = AppStylesV2.primary,
  backgroundColor = AppStylesV2.border_default,
  children,
  style,
}) => {
  const viewStyles = useStyle(styles);

  // Memoize calculated values to prevent unnecessary recalculations
  const calculatedValues = useMemo(() => {
    // Ensure progress is between 0 and 1
    const clampedProgress = Math.max(0, Math.min(1, progress));

    // Calculate the radius (accounting for stroke width)
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    // Calculate stroke dash array for progress
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference * (1 - clampedProgress);

    // Center the circle
    const center = size / 2;

    return {
      clampedProgress,
      radius,
      circumference,
      strokeDasharray,
      strokeDashoffset,
      center,
    };
  }, [progress, size, strokeWidth]);

  return (
    <View style={[viewStyles.container, { width: size, height: size }, style]}>
      {/* Background Circle */}
      <Svg width={size} height={size} style={viewStyles.svg}>
        <Circle
          cx={calculatedValues.center}
          cy={calculatedValues.center}
          r={calculatedValues.radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
      </Svg>
      
      {/* Progress Circle */}
      <Svg width={size} height={size} style={viewStyles.progressSvg}>
        <Circle
          cx={calculatedValues.center}
          cy={calculatedValues.center}
          r={calculatedValues.radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={calculatedValues.strokeDasharray}
          strokeDashoffset={calculatedValues.strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${calculatedValues.center} ${calculatedValues.center})`}
        />
      </Svg>
      
      {/* Children (Button) */}
      <View style={viewStyles.childrenContainer}>
        {children}
      </View>
    </View>
  );
};

export default React.memo(CircularProgressBorder);
