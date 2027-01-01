import React from 'react';
import {View, StyleProp, ViewStyle} from 'react-native';
import {BlurView as NativeBlurView} from '@react-native-community/blur';
import {Util} from 'urpay/utils/index';
import {useTheme} from 'src/Theme/useTheme';
import {BLUR_TYPES} from './constants';

type BlurType = (typeof BLUR_TYPES)[keyof typeof BLUR_TYPES];

interface IBlurViewProps {
  style?: StyleProp<ViewStyle>;
  blurType?: BlurType;
  blurAmount?: number;
  reducedTransparencyFallbackColor?: string;
  androidFallbackColor?: string;
  children?: React.ReactNode;
}

const BlurView: React.FC<IBlurViewProps> = ({
  style,
  blurType = BLUR_TYPES.LIGHT,
  blurAmount = 10,
  reducedTransparencyFallbackColor,
  androidFallbackColor,
  children,
}) => {
  const {AppStylesV2} = useTheme();
  const isIOS = Util.Functions.IsIOS();

  if (isIOS) {
    return (
      <NativeBlurView
        style={style}
        blurType={blurType}
        blurAmount={blurAmount}
        reducedTransparencyFallbackColor={reducedTransparencyFallbackColor}>
        {children}
      </NativeBlurView>
    );
  }

  return (
    <View style={[style, {backgroundColor: androidFallbackColor ?? AppStylesV2.background_dark_60}]}>
      {children}
    </View>
  );
};

export default React.memo(BlurView);
