import {StyleSheet} from 'react-native';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_dark,
    },
    cameraContainer: {
      width: getScaleSize(240),
      height: getScaleSize(240),
      borderRadius: 4,
      overflow: 'hidden',
      backgroundColor: AppStylesV2.background_secondary,
    },
    camera: {
      flex: 1,
    },
    warningContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: AppStylesV2.page_padding,
    },
    warningText: {
      textAlign: 'center',
    },
    scanText: {
      marginTop: 24,
      fontWeight: 'bold',
    },
    uploadButton: {
      marginTop: 32,
    },
    content_inverted: AppStylesV2.content_inverted,
    button_action: AppStylesV2.button_action,
  });

export default styles;
