import {StyleSheet} from 'react-native';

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
      color: AppStylesV2.content_body,
      textAlign: 'center',
      letterSpacing: 0,
      lineHeight: 20,
      marginBottom: 20,
      opacity: 0.5,
    },
    forgot: {
      color: AppStylesV2.content_secondary,
      textAlign: 'center',
    },
    profileImgContainer: {
      marginBottom: 20,
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_default,
    },
    bodyContainer: {
      flex: 1,
      padding: 0,
      position: 'absolute',
      height: '100%',
      width: '100%',
      paddingTop: AppStylesV2.header_height,
    },
    background_light: {
      color: AppStylesV2.background_light,
    },
  });

export default style;
