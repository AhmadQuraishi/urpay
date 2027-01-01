import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    overlay: {
      flex: 1,
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundColor: AppStylesV2.background_light_50,
    },

    centerIcon: {
      position: 'absolute',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: 120,
      width: 120,
      borderRadius: 120 / 2,
      backgroundColor: AppStylesV2.background_light_50,
    },
    scanText: {
      marginTop: 3,
      textAlign: 'center',
      color: AppStylesV2.content_inverted,
    },

    footerContainer: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    footerBarcodeSection: {
      marginTop: 30,
      height: 60,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    showQRCodeLabel: {
      color: AppStylesV2.content_secondary,
      textAlign: 'center',
    },
  });

export default style;
