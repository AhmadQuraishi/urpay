// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import { useAsset } from './helper';
import { View, StyleSheet } from 'react-native';
export type Props = {
  name: string,
  width?: number,
  height?: number,
  fill?: string,
  style?: Object,
  stroke?: string,
  colorFilters?: any,
};

function Icon(props: Props): any {
  const {
    name,
    width = 18,
    height = 18,
    style,
    fill = 'transparent',
    stroke,
    colorFilters,
  } = props;
  const [IconView, source, customStyle] = useAsset(props);

  // Filter out fontSize from styles as it can cause crashes in SVG rendering
  // when non-numeric values like 'S', 'M', 'XS' are passed
  const safeStyle = React.useMemo(() => {
    const flattenedStyle = StyleSheet.flatten([style, customStyle]);
    if (flattenedStyle) {
      const { fontSize, ...rest } = flattenedStyle;
      return rest;
    }
    return flattenedStyle;
  }, [style, customStyle]);

  return (
    <View {...getTestId('View.d30f69c7-50f6-4253-8542-424dc060d77f.' + name)}>
      <IconView
        {...getTestId('IconView.dddbe7a7-5de7-48e0-8d3f-90dd4f5eb995.' + name)}
        {...source}
        name={name}
        width={width}
        height={height}
        fill={fill}
        stroke={stroke}
        colorFilters={colorFilters}
        style={safeStyle}
      />
    </View>
  );
}
export default React.memo(Icon);
