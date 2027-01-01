// @flow
import { SvgProps, RectProps } from 'react-native-svg';
import { ColorValue } from 'react-native';
export type DashedBorderCardType = {
  dashLength?: number,
  spaceLength?: number,
  borderColor?: ColorValue,
  borderRadius?: Number,
  SVGProps?: SvgProps,
  ReactProps?: RectProps,
  height?: Number,
};
