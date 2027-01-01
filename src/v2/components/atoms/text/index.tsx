import React from 'react';
import {
  I18nManager,
  NativeSyntheticEvent,
  Platform,
  Text as RNText,
  StyleProp,
  TextLayoutEventData,
  TextStyle,
} from 'react-native';
import { useTheme } from 'src/Theme/useTheme';
import { getScaleSize } from 'urpay/utils/dimensionsUtil';
import { ALIGNMENTS, TEXT_SIZES, WEIGHTS } from './constants';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import View from '../view';
import { t } from 'i18next';

export type TextSize = keyof typeof TEXT_SIZES;
export type Align = (typeof ALIGNMENTS)[keyof typeof ALIGNMENTS];
export type Weight = (typeof WEIGHTS)[keyof typeof WEIGHTS];

interface ILabelTranslation {
  key: string;
  interpolationMap?: Record<string, unknown>;
}

export type LabelTranslationType = string | ILabelTranslation;
export interface ITextProps {
  label: LabelTranslationType;
  textSize?: TextSize;
  weight?: Weight;
  align?: Align;
  color?: string;
  lineHeight?: number;
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
  skeleton?: boolean;
  onTextLayout?: (event: NativeSyntheticEvent<TextLayoutEventData>) => void;
}

const Text: React.FC<ITextProps> = ({
  textSize,
  weight = 'regular',
  align = 'start',
  color,
  lineHeight,
  numberOfLines = 0,
  label,
  style,
  skeleton = false,
  onTextLayout,
}) => {
  const { AppStylesV2 } = useTheme();
  const textStyle = useStyle(styles);
  const fontSize = getScaleSize(TEXT_SIZES[textSize ?? 'M']);
  const lineHeightAdjusted = lineHeight
    ? getScaleSize(lineHeight)
    : undefined;  
  const fontWieght = textStyle[`${weight}`];
  const textAlign = textStyle[`${align}`];

  const translatedText = label
    ? typeof label === 'string'
      ? label
      : label.interpolationMap
        ? t(label.key, label.interpolationMap)
        : t(label.key)
    : '';
  const hasRiyal = translatedText.includes('﷼');
  const hasPlus =  Platform.OS === 'android' && translatedText.charAt(0) === '+';

  return (
    <View skeleton={skeleton} style={style}>
      <RNText
        allowFontScaling={false}
        adjustsFontSizeToFit={false}
        numberOfLines={numberOfLines}
        onTextLayout={onTextLayout}
        style={[
          fontWieght,
          textAlign,
          { fontSize: fontSize, color: color ?? AppStylesV2.content_heading},
          hasRiyal && textStyle.riyal,
        hasPlus && {direction:"ltr", textAlign: I18nManager.isRTL ? "right" : "left" } ,
          // lineHeightAdjusted && { lineHeight: lineHeightAdjusted + (hasRiyal ? 4 : 0) },
        ]}>
        {translatedText}
      </RNText>
    </View>
  );
};

export default React.memo(Text);
