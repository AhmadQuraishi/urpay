import React, { useMemo } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  StyleProp,
  ViewStyle,
  ImageStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Lottie from 'src/v2/components/atoms/media/lottie';
import { LottieAnimationName } from 'src/v2/components/atoms/media/lottie/constants';
import AnimatedLottieViewProps from 'lottie-react-native';
import Image from 'src/v2/components/atoms/media/image';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
// Type definitions for background props
export interface ILottieBackgroundProps {
  name: LottieAnimationName;
  style?: AnimatedLottieViewProps['style'];
  withGradient?: boolean;
  onAnimationFinish?: ((isCancelled: boolean) => void) | undefined;
}

export interface IImageBackgroundProps {
  source: string;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
  style?: StyleProp<ImageStyle>;
}

export interface IGradientBackgroundProps {
  colors: (string | number)[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  locations?: number[];
  style?: StyleProp<ViewStyle>;
}

export interface IBackgroundProps {
  lottieProps?: ILottieBackgroundProps;
  imageProps?: IImageBackgroundProps;
  gradientProps?: IGradientBackgroundProps;
}

interface BackgroundViewProps extends IBackgroundProps {
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

const BackgroundView: React.FC<BackgroundViewProps> = ({
  lottieProps,
  imageProps,
  gradientProps,
  style,
  children,
}) => {
  const isIOS = Platform.OS === 'ios';
  const viewStyle = useStyle(styles);
  // Determine which background to show based on platform and available props
  const shouldShowLottie = useMemo(() => {
    if (!lottieProps) return false;

    // If lottie is provided with image or gradient, show lottie only on iOS
    if (imageProps || gradientProps) {
      return isIOS;
    }

    // If only lottie is provided, show on both platforms
    return true;
  }, [lottieProps, imageProps, gradientProps, isIOS]);

  const shouldShowImage = useMemo(() => {
    if (!imageProps) return false;

    // If lottie is also provided, show image only on Android
    if (lottieProps) {
      return !isIOS;
    }

    // If only image is provided (no lottie), show on both platforms
    return true;
  }, [lottieProps, imageProps, isIOS]);

  const shouldShowGradient = useMemo(() => {
    if (!gradientProps) return false;

    // If lottie is also provided, show gradient only on Android (and only if no image)
    if (lottieProps) {
      // Image takes priority over gradient on Android
      if (imageProps) return false;
      return !isIOS;
    }

    // If only gradient is provided (no lottie), show on both platforms
    return true;
  }, [lottieProps, imageProps, gradientProps, isIOS]);

  // Render Lottie background using the existing Lottie component
  const renderLottieBackground = useMemo(() => {
    if (!shouldShowLottie || !lottieProps) return null;

    const {
      name,
      style: lottieStyle,
      withGradient,
      onAnimationFinish,
    } = lottieProps;

    return (
      <Lottie
        name={name}
        style={[viewStyle.absoluteFill, lottieStyle]}
        withGradient={withGradient}
        onAnimationFinish={onAnimationFinish}
      />
    );
  }, [shouldShowLottie, lottieProps, viewStyle]);

  // Render Image background
  const renderImageBackground = useMemo(() => {
    if (!shouldShowImage || !imageProps) return null;

    const { source, resizeMode = 'cover', style: imageStyle } = imageProps;

    return (
      <Image
        name={source}
        resizeMode={resizeMode}
        style={[viewStyle.absoluteFill, imageStyle]}
      />
    );
  }, [shouldShowImage, imageProps, viewStyle]);

  // Render Gradient background
  const renderGradientBackground = useMemo(() => {
    if (!shouldShowGradient || !gradientProps) return null;

    const {
      colors,
      start = { x: 0, y: 0 },
      end = { x: 0, y: 1 },
      locations,
      style: gradientStyle,
    } = gradientProps;

    return (
      <LinearGradient
        colors={colors}
        start={start}
        end={end}
        locations={locations}
        style={[viewStyle.absoluteFill, gradientStyle]}
      />
    );
  }, [shouldShowGradient, gradientProps, viewStyle]);

  // If no background props provided, just render children
  if (!lottieProps && !imageProps && !gradientProps) {
    return <>{children}</>;
  }

  return (
    <View style={[viewStyle.container, style]}>
      {renderLottieBackground}
      {renderImageBackground}
      {renderGradientBackground}
      {children}
    </View>
  );
};

export default React.memo(BackgroundView);
