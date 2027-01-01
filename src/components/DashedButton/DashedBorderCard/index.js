// @flow
import React from 'react';
import Svg, { Rect } from 'react-native-svg';
import { useTheme } from 'src/Theme/useTheme';
import type { DashedBorderCardType } from './types';

function DashedBorderCard(props: DashedBorderCardType) {
  const { AppStylesV2 } = useTheme();
  const {
    borderRadius = AppStylesV2.border_radius,
    borderColor = AppStylesV2.border_action,
    dashLength = 5,
    spaceLength = 5,
    height = 64,
  } = props;
  return (
    <Svg
      width={'100%'}
      fill="none"
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: 'absolute' }}
      {...props.SVGProps}>
      <Rect
        x={0.5}
        y={0.5}
        width={'99.5%'}
        height={height - 1}
        rx={borderRadius}
        stroke={borderColor}
        strokeDasharray={`${dashLength},${spaceLength}`}
        {...props.ReactProps}
      />
    </Svg>
  );
}
export default React.memo(DashedBorderCard);