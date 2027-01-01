import {StyleSheet, I18nManager} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    textContainer: {
      marginTop: 30,
      justifyContent: 'center',
      alignSelf: 'center',
      marginBottom: 55,
    },
    header: {
      color: AppStylesV2.content_heading,
      textAlign: 'center',
      marginBottom: 20,
      letterSpacing: 0,
      fontWeight: 'bold',
      fontSize: 30,
    },
    bodyContainer: {
      flex: 1,
      padding: 0,
      position: 'absolute',
      height: '100%',
      width: '100%',
      paddingTop: AppStylesV2.header_height,
    },
    inputFieldsMainContainer: {
      marginTop: 15,
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      alignSelf: 'center',
      width: '90%',
    },
    inputField: {
      width: '100%',
      alignSelf: 'center',
      opacity: 0,
      position: 'absolute',
    },
    otpFields: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 74,
      height: 102,
      borderRadius: AppStylesV2.border_radius,
      ...AppStylesV2.shadow(),
    },
    message: {
      marginTop: 12,
      color: AppStylesV2.content_body,
      textAlign: 'center',
      letterSpacing: 0,
      opacity: 0.5,
    },
  });

export default style;
