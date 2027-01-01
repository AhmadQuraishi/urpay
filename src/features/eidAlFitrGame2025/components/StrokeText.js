//@flow

import {memo} from 'react';
import Svg, {Text} from 'react-native-svg';
import React from 'react';
import {PixelRatio, Platform} from 'react-native';
import languageUtil from 'urpay/utils/languageUtil';
import {convertArabic} from '../utils';
import i18n from 'src/i18next/i18n';

export const StrokeText: React$AbstractComponent<any, void> = memo((props) => {
  const style = props.style ? props.style : undefined;

  const fontSize = style && style.fontSize ? style.fontSize : 14;
  const fontFamily = style && style.fontFamily ? style.fontFamily : undefined;
  const fontWeight = style && style.fontWeight ? style.fontWeight : undefined;
  const fill = style && style.color ? style.color : undefined;
  const stroke = props.colorStroke ? props.colorStroke : undefined;
  const strokeWidth = props.strokeWidth
    ? PixelRatio.roundToNearestPixel(props.strokeWidth)
    : PixelRatio.roundToNearestPixel(fontSize * 0.08);
  const dy = props.dy ? props.dy : null;
  const exactFit = props.exactFit ? props.exactFit : false;
  const textAnchor = props.textAnchor ? props.textAnchor : null;
  const letterSpacing = props.letterSpacing ? props.letterSpacing : '0';

  const textWidth = props.width;

  // Shadow properties
  const shadowColor = props.shadowColor || 'black';
  const shadowOffsetX = props.shadowOffsetX || 2;
  const shadowOffsetY = props.shadowOffsetY || 4;

  // Only apply shadow on Android
  const shouldApplyShadow =
    Platform.OS === 'android' && (props.withShadow ?? true);

  // Calculate text position
  const textX =
    textAnchor && textAnchor === 'start'
      ? undefined
      : textAnchor && textAnchor === 'end'
        ? textWidth - strokeWidth
        : exactFit
          ? undefined
          : textWidth / 2;

  const textY = props.height / 2;

  // Process the text with arabic-persian-reshaper if it's Arabic/Persian
  const processedText =
    typeof props.children === 'string' && i18n.language === 'ar'
      ? convertArabic(props.children)
      : props.children;

  return (
    <Svg width={textWidth} height={props.height} style={style}>
      {/* Shadow layer (only for Android) */}
      {shouldApplyShadow && (
        <Text
          fill={shadowColor}
          fontSize={fontSize}
          fontFamily={fontFamily}
          fontWeight={fontWeight}
          strokeWidth={0} // No stroke for shadow
          height={fontSize}
          letterSpacing={letterSpacing}
          textAnchor={textAnchor ? textAnchor : exactFit ? 'start' : 'middle'}
          x={textX ? textX + shadowOffsetX : shadowOffsetX}
          y={textY + shadowOffsetY}
          dy={dy}>
          {processedText}
        </Text>
      )}

      {/* Stroke layer */}
      <Text
        fill={fill}
        stroke={stroke}
        fontSize={fontSize}
        fontFamily={fontFamily}
        fontWeight={fontWeight}
        strokeWidth={strokeWidth}
        height={fontSize}
        letterSpacing={letterSpacing}
        textAnchor={textAnchor ? textAnchor : exactFit ? 'start' : 'middle'}
        x={textX}
        y={textY}
        dy={dy}>
        {processedText}
      </Text>

      {/* Fill layer */}
      <Text
        fill={fill}
        fontSize={fontSize}
        fontFamily={fontFamily}
        fontWeight={fontWeight}
        strokeWidth={0} // No stroke for fill
        height={fontSize}
        letterSpacing={letterSpacing}
        textAnchor={textAnchor ? textAnchor : exactFit ? 'start' : 'middle'}
        x={textX}
        y={textY}
        dy={dy}>
        {processedText}
      </Text>
    </Svg>
  );
});
