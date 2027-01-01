import React, {useState} from 'react';
import {Platform} from 'react-native';
import WebView from 'react-native-webview';
import View from 'src/v2/components/atoms/view';
import {Loader} from 'src/components/Loader';
import {useStyle} from 'src/Theme/useStyle';
import CloseModal from './components/CloseModal';
import useController from './controller';
import styles from './styles';

const GameScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {handleMessage, webViewRef, closeModalRef, onAccept, onReject, source} =
    useController();
  const [isLoading, setLoading] = useState(true);

  const textZoom = Platform.select({ios: 0, android: 100});

  return (
    <View style={viewStyle.container}>
      <WebView
        ref={webViewRef}
        nestedScrollEnabled={false}
        setDisplayZoomControls={false}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        textZoom={textZoom}
        bounces={false}
        scalesPageToFit
        javaScriptEnabled
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        setBuiltInZoomControls={false}
        allowsAirPlayForMediaPlayback={false}
        automaticallyAdjustsScrollIndicatorInsets={false}
        automaticallyAdjustContentInsets={false}
        scrollEnabled={false}
        style={viewStyle.webView}
        source={source}
        overScrollMode="never"
        onMessage={handleMessage}
      />
      <CloseModal
        onAccept={onAccept}
        onReject={onReject}
        closeModalRef={closeModalRef}
      />
      {isLoading && <Loader visible />}
    </View>
  );
};

export default React.memo(GameScreen);

