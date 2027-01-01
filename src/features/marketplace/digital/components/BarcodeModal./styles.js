import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: AppStylesV2.neutrals_1000 + '3D',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContainer: {
      backgroundColor: AppStylesV2.background_action,
      borderRadius: 16,
      padding: 24,
      width: '92%',
      position: 'relative',
      overflow: 'hidden',
    },
    modalContent: {
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 3,
    },
    closeButton: {
      position: 'absolute',
      top: -8,
      right: -8,
      zIndex: 10,
    },
    urpayLogoTopLeft: {
      position: 'absolute',
      top: -26,
      left: 0,
      zIndex: 0,
    },
    urpayLogoBottomRight: {
      position: 'absolute',
      bottom: '-23%',
      right: 0,
      zIndex: 0,
    },
    storeLogoContainer: {
      borderRadius: 50,
      borderWidth: 6,
      top: -25,
      position: 'absolute',
      borderColor: AppStylesV2.background_light,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 5,
    },
    storeLogo: {
      width: 58,
      height: 58,
      borderRadius: 50,
    },
    storeNameText: {
      color: AppStylesV2.content_heading,
      textAlign: 'center',
      marginTop: 34,
    },
    barcodeContainer: {
      backgroundColor: AppStylesV2.background_light,
      borderTopRightRadius: 4,
      borderTopLeftRadius: 24,
      borderBottomLeftRadius: 24,
      borderBottomRightRadius: 24,
      paddingTop: 8,
      width: '100%',
      height: 235,
      marginTop: 48,
      marginBottom: 24,
      alignItems: 'center',
      position: 'relative',
      zIndex: 2,
    },
    qrCode: {
      width: 96,
      height: 100,
      maxWidth: 221,
      maxHeight: 102,
      marginTop: 24,
    },
    instructionText: {
      color: AppStylesV2.content_tertiary,
      textAlign: 'center',
      paddingHorizontal: 16,
      zIndex: 2,
    },
    urpayLogo: {
      resizeMode: 'contain',
    },
    defaultImage: {
      top: -16,
    },
  });

export default styles;
