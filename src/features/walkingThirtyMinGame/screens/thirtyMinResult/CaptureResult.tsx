import React from 'react';
import {StyleSheet, View} from 'react-native';
import ViewShot from 'react-native-view-shot';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
const CaptureResult = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const viewRef = React.useRef<ViewShot | null>(null);
  function generateRandomInteger() {
    const lowCeil = Math.ceil(10000);
    const highFloor = Math.floor(100000000);
    const randomFloat = lowCeil + Math.random() * (highFloor - lowCeil);
    return Math.floor(randomFloat);
  }
  const captureOptions = {
    fileName: props.savedFileName || `urpay-${generateRandomInteger()}-details`,
    format: 'jpg',
    quality: 0.9,
  };
  React.useEffect(() => {
    setTimeout(async () => {
      if (viewRef.current && props?.onCaptureImage) {
        try {
          const uri = await viewRef.current.capture();
          props.onCaptureImage?.(uri);
        } catch (err) {
          console.error('onCaptureImage', err);
        }
      }
    }, 500);
  }, [props?.onCaptureImage]);
  return (
    <ViewShot
      ref={viewRef}
      style={[styles.container, props?.style]}
      options={captureOptions}>
      <View
        style={{
          paddingVertical: AppStylesV2.page_padding,
          marginBottom: 20,
        }}>
        {props.children}
      </View>
    </ViewShot>
  );
};

export const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_action,
      flex: 1,
      width: '100%',
      paddingTop: 30,
      paddingBottom: 14,
      position: 'absolute',
      height: '70%',
    },
  });

export default CaptureResult;
