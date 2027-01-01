import React, { useState } from 'react';
import { useAsset } from '../util/helper';
import { ImageRequireSource, ImageResizeMode, StyleProp, ViewStyle } from 'react-native';
import FastImage, { ImageStyle, Source } from 'react-native-fast-image';
import LottieReactView, { AnimationObject } from 'lottie-react-native';
import View from '../../view';

export type ImageSourceType = 'icon' | 'image' | 'gif' | 'json';

export interface IImageProps {
  name: string | Source | ImageRequireSource | AnimationObject | { uri: string } | undefined;
  width?: number;
  height?: number;
  fill?: string;
  resizeMode?: ImageResizeMode | undefined;
  style?: StyleProp<ViewStyle>;
  placeholder?: string;
  sourceType?: ImageSourceType;
  skeleton?: boolean;
};

const Image: React.FC<IImageProps> = (props) => {
  const { style, width, height, name = '', placeholder, resizeMode, sourceType, skeleton = false } = props;
  const [hasError, setHasError] = useState(false);

  React.useEffect(() => {
    setHasError(false);
  }, [name]);

  let isHttpUrl: boolean = false;

  if (typeof (name) === 'string') {
    isHttpUrl = name.startsWith('http://') || name.startsWith('https://');
  }

  const handleError = React.useCallback(() => {
    console.log('it has an error', true);
    setHasError(true);
  }, []);

  const handleLoad = React.useCallback(() => {
    setHasError(false);
  }, []);

  const [PlaceholderIconView, placeholderSource, placeholderCustomStyle] = useAsset({
    width,
    height,
    name: placeholder,
    style,
  });
  // Always call useAsset for the main image
  let iconName = 'img#' + name;
  const [IconView, source, customStyle] = useAsset({
    width,
    height,
    name: iconName,
    style,
  });

  const getFastImageResizeMode = React.useMemo(() => {
    switch (resizeMode) {
      case 'contain':
        return FastImage.resizeMode.contain;
      case 'cover':
        return FastImage.resizeMode.cover;
      case 'stretch':
        return FastImage.resizeMode.stretch;
      case 'center':
        return FastImage.resizeMode.center;
      default:
        return FastImage.resizeMode.cover;
    }
  }, [resizeMode]);

  const renderImageContent = () => {
    if (sourceType === 'json') {
      return (
        <LottieReactView
          source={name as AnimationObject || { uri: name } as { uri: string }}
          style={[{ width, height }, style as ImageStyle]}
          resizeMode={'contain'}
          autoPlay={true}
          loop={true}
        />
      );
    }

    if (isHttpUrl) {
      if (hasError) {
        return <PlaceholderIconView {...placeholderSource} {...props} style={[style, placeholderCustomStyle]} />;
      }

      return (
        <FastImage
          source={{ uri: name } as Source | ImageRequireSource}
          style={[{ width, height }, style as ImageStyle]}
          resizeMode={getFastImageResizeMode}
          onError={handleError}
          onLoad={handleLoad}
        />
      );
    }

    return <IconView {...source} {...props} style={[style, customStyle]} />;
  };

  return (
    <View skeleton={skeleton} style={[{ width, height }, style]}>
      {renderImageContent()}
    </View>
  );
};

export default React.memo(Image);
