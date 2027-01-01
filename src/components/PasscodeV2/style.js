import { I18nManager, Platform, StyleSheet } from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    textContainer: {
      flex: 1,
      justifyContent: 'center',
      paddingLeft: '10%',
      paddingRight: '10%',
    },
    header: {
      color: AppStylesV2.content_heading,
      textAlign: 'center',
      marginBottom: 20,
      letterSpacing: 0,
      fontWeight: 'bold',
      fontSize: 30,
    },
    message: {
      color: AppStylesV2.content_paragraph,
      textAlign: 'center',
      letterSpacing: 0,
      lineHeight: 20,
      marginBottom: 20,
      opacity: 0.5,
    },
    forgot: {
      textAlign: 'center',
    },
    profileImgContainer: {
      marginBottom: 20,
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_light,
    },
    bodyContainer: {
      flex: 1,
      padding: 0,
      position: 'absolute',
      height: '100%',
      width: '100%',
      paddingTop: AppStylesV2.header_height,
    },
    inputFieldMainContainer: {
      marginTop: 15,
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      alignSelf: 'center',
      //width: 150,
    },
    inputField: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1,
    },
    passcode: {
      width: 10,
      height: 10,
      borderRadius: 10 / 2,
    },
    passcodeContainer: {
      borderRadius: AppStylesV2.border_radius,
      height: 80,
      width: 80,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 6,
      backgroundColor: AppStylesV2.otp_empty,
      ...AppStylesV2.shadow(),
    },
  });

export default style;
