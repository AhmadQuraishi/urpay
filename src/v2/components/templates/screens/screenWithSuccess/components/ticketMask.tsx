import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Rect, Circle, Defs, Mask } from 'react-native-svg';

interface TicketMaskProps {
  width: number;
  height: number;
  cutY: number;
  dotGap?: number;
  dotRadius?: number;
  fill?: string; // <-- new prop
  dotColor?: string; // <-- color for the dashed line dots
  children?: React.ReactNode;
  paddingHorizontal?: number;
  /** When true the card sizes to `height` instead of filling the screen. */
  fit?: boolean;
}

const BORDER_RADIUS = 16;

const TicketMask: React.FC<TicketMaskProps> = ({
  width,
  height,
  cutY,
  dotGap = 8,
  dotRadius = 1.5,
  fill = 'white', // default fill
  dotColor = 'transparent', // default grey color for dots
  children,
  paddingHorizontal = 30,
  fit = false,
}) => {
  const CUT_RADIUS = 14;
  const dotCount = Math.floor((width - paddingHorizontal * 2) / dotGap);
  const defaultDotProps = (i: number) => {
    return {
      key: i,
      cx: paddingHorizontal + i * dotGap + dotGap / 2,
      cy: cutY,
      r: dotRadius,
    };
  };
  return (
    <View
      style={[fit ? styles.fitContainer : styles.container, { width, height, borderRadius: BORDER_RADIUS }]}>
      <View style={{ position: 'absolute', width, height, borderRadius: BORDER_RADIUS }}>
        <Svg width={width} height={height}>
          <Defs>
            <Mask id="mask">
              {/* Card body */}
              <Rect
                width={width}
                height={height}
                fill="white"
                rx={BORDER_RADIUS}
                ry={BORDER_RADIUS}
              />

              {/* Left hole */}
              <Circle cx={0} cy={cutY} r={CUT_RADIUS} />

              {/* Right hole */}
              <Circle cx={width} cy={cutY} r={CUT_RADIUS} />
              {dotColor === 'transparent' &&
                Array.from({ length: dotCount }).map((_, i) => (
                  <Circle {...defaultDotProps(i)} />
                ))}
            </Mask>
          </Defs>

          {/* Masked rect using passed fill */}
          <Rect
            width={width}
            height={height}
            fill={fill} // <-- use fill prop here
            mask="url(#mask)"
            rx={BORDER_RADIUS}
            ry={BORDER_RADIUS}
          />

          Visible grey dashed line circles
          {dotColor !== 'transparent' &&
            Array.from({ length: dotCount }).map((_, i) => (
              <Circle {...defaultDotProps(i)} fill={dotColor} strokeWidth={20} />
            ))}
        </Svg>
      </View>
      {/* Children above mask */}
      <View style={styles.childrenContainer}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    alignSelf: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  fitContainer: {
    overflow: 'hidden',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  childrenContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TicketMask;
