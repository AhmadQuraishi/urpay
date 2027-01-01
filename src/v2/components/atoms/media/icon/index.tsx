import React from 'react';
import { useAsset } from '../util/helper';
import {ImageResizeMode, StyleProp, StyleSheet, ViewStyle } from 'react-native';
export type IIconProps = {
  resizeMode?: ImageResizeMode,
  name: string;
  width?: number;
  height?: number;
  fill?: string;
  stroke?: string;
  style?: StyleProp<ViewStyle>;
};

const Icon: React.FC<IIconProps> = (props) => {
  const { name, width = 24, height = 24, style, fill = 'transparent', stroke, resizeMode } = props;
  const [IconView, source, customStyle] = useAsset(props);
  const compindedStyle = React.useMemo(() => {
    // Filter out fontSize from styles as it can cause crashes in SVG rendering
    // when non-numeric values like 'S', 'M', 'XS' are passed
    const flattenedStyle = StyleSheet.flatten([customStyle, style]);
    if (flattenedStyle) {
      const { fontSize, ...safeStyle } = flattenedStyle;
      return safeStyle;
    }
    return flattenedStyle;
  }, [customStyle, style]);

  return (
    <IconView
      {...source}
      name={name}
      width={width}
      height={height}
      fill={fill}
      stroke={stroke}
      style={compindedStyle}
      resizeMode={resizeMode}
    />
  );
};
export default React.memo(Icon);
