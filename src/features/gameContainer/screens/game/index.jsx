import {Platform, StyleSheet, View} from 'react-native';
import WebView from 'react-native-webview';
import React, {useState} from 'react';
import {CloseModal} from './closeModal';
import {useController} from './useController';
import {Loader} from 'src/components/Loader';

export const GameLauncher = () => {
  const {handleMessage, webViewRef, closeModalRef, onAccept, onReject, source} =
    useController();

  const [isLoading, setLoading] = useState(true);

  const startLoading = () => setLoading(true);

  const stopLoading = () => setLoading(false);
  const textZoom = Platform.select({
    ios: 0,
    android: 100,
  });

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        nestedScrollEnabled={false}
        setDisplayZoomControls={false}
        onLoadStart={startLoading}
        onLoadEnd={stopLoading}
        textZoom={textZoom}
        bounces={false}
        scalesPageToFit={true}
        javaScriptEnabled
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        setBuiltInZoomControls={false}
        allowsAirPlayForMediaPlayback={false}
        automaticallyAdjustsScrollIndicatorInsets={false}
        automaticallyAdjustContentInsets={false}
        scrollEnabled={false}
        style={styles.webViewContainer}
        source={source}
        overScrollMode="never"
        onMessage={(event) => {
          handleMessage(event);
        }}
      />
      <CloseModal
        onAccept={onAccept}
        onReject={onReject}
        webViewRef={webViewRef}
        closeModalRef={closeModalRef}
      />
      {isLoading && <Loader visible />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webViewContainer: {
    flex: 1,
  },
});
