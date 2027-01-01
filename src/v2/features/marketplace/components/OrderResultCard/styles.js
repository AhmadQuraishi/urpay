import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      minHeight: 126,
      minWidth: '100%',
      maxWidth: '100%',
      borderRadius: 20,
      marginBottom: 16,
      backgroundColor: AppStylesV2.button_tertiary + '1A',
    },
    avatarAndNameContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
    },
    p12: {
      padding: 12,
      paddingBottom: 10,
    },
    cardBg: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: '100%',
      height: '100%',
      alignItems: 'flex-end',
    },
    fill: {
      flex: 1,
    },
    voucherContainer: {
      backgroundColor: AppStylesV2.background_action,
      padding: 10,
      borderRadius: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      flex: 1,
    },
    copyContainer: {
      backgroundColor: AppStylesV2.button_secondary,
      padding: 10,
      minWidth: 43,
      minHeight: 41,
    },
    productImage: {
      width: 35,
      height: 35,
      borderRadius: 100,
    },
    barCodeContainer: {
      flex: 0.17,
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 8,
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    descriptionText: {
      maxWidth: '100%',
    },
    descriptionTextWithQR: {
      maxWidth: '90%',
    },
  });

export default style;
