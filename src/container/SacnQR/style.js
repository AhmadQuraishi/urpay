import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils/index';

export const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  title: {
    lineHeight: 31,
    marginVertical: 24,
  },
  qrContainer: {
    alignSelf: 'center',
    marginVertical: 22,
  },
  description: {
    lineHeight: 17,
    marginVertical: 15,
  },
  shareOptionContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 14,
  },
  buttonContainer: {
    alignSelf: 'stretch',
    marginBottom: 15,
  },
});

export const scannerStyles = (AppStylesV2) =>
  StyleSheet.create({
    scannerContainer: {
      alignItems: 'center',
    },
    title: {
      lineHeight: 31,
      letterSpacing: -1,
    },
    description: {
      lineHeight: 20,
      maxWidth: 250,
      marginVertical: 16,
    },
    contentBox: {
      alignSelf: 'stretch',
      alignItems: 'center',
    },
    cameraContainer: {
      marginHorizontal: 16,
      alignItems: 'center',
      marginVertical: 24,
      borderRadius: 18,
      overflow: 'hidden',
      backgroundColor: AppStylesV2.opacity_grey,
      alignSelf: 'stretch',
      height: Util.Functions.GetDeviceDimensions().height / 2,
      borderColor: AppStylesV2.border_default,
      borderWidth: 14,
    },
    cameraBox: {
      width: '100%',
      height: '100%',
      borderStyle: 'dashed',
      borderWidth: 1.8,
      borderColor: AppStylesV2.border_default,
    },
    warningContainer: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
      top: Util.Functions.GetDeviceDimensions().height / 4 - 7,
    },
    warningText: {
      color: AppStylesV2.content_heading,
      lineHeight: 13,
    },
    shadowBox: {
      backgroundColor: AppStylesV2.background_gray_10,
      height: 68,
      width: 68,
      borderRadius: 34,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
    },
    scanButtonStyle: {
      fontSize: 16,
      fontWeight: '500',
      color: AppStylesV2.primary,
      fontFamily: 'SF Pro',
    },
    buttonContainer: {
      alignSelf: 'stretch',
      marginBottom: 15,
    },
  });
