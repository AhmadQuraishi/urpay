import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      position: 'absolute',
      borderTopLeftRadius: 15,
      borderTopRightRadius: 15,
      padding: 15,
      bottom: 0,
      left: 0,
      backgroundColor: AppStylesV2.background_light,
    },
    closeIconContainer: {
      alignItems: 'flex-end',
      paddingRight: 20,
      paddingTop: 20,
    },
    bodyContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoContainer: {
      position: 'absolute',
      zIndex: 10,
      backgroundColor: AppStylesV2.background_action,
      padding: 8,
      borderRadius: 30,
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
      textAlign: 'center',
    },
    showQRCodeIcon: {
      marginBottom: 4,
    },
  });

export default style;
