import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import {View, Image, StyleSheet} from 'react-native';
import {PinchGestureHandler, State} from 'react-native-gesture-handler';
import {useStyle} from 'src/Theme/useStyle';

const ImageViewer = ({imageUrl}) => {
  const styles = useStyle(style);
  const [scale, setScale] = useState(1);

  const onZoomEvent = (event) => {
    setScale(event.nativeEvent.scale);
  };

  const onZoomStateChange = (event) => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
      setScale(Math.max(1, scale));
    }
  };

  return (
    <View
      {...getTestId('View.a6235b7a-5413-4584-85da-982e0043f263')}
      style={styles.container}>
      <PinchGestureHandler
        {...getTestId(
          'PinchGestureHandler.d157cc90-3335-41b3-8820-8c4783893510'
        )}
        onGestureEvent={onZoomEvent}
        onHandlerStateChange={onZoomStateChange}>
        <Image
          {...getTestId('Image.504bb221-a743-478e-804b-64d604676846')}
          source={{uri: imageUrl}}
          style={{...styles.image, transform: [{scale}]}}
        />
      </PinchGestureHandler>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_dark,
    },
    image: {
      flex: 1,
      resizeMode: 'cover',
    },
    closeButton: {
      position: 'absolute',
      top: 20,
      right: 20,
      zIndex: 1,
    },
  });

export default ImageViewer;
