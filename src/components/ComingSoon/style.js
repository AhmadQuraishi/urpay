import {StyleSheet, I18nManager} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    closeIcon: {
      position: 'absolute',
      padding: 5,
      zIndex: 5,
      top: AppStylesV2.page_padding + 4,
      right: AppStylesV2.page_padding + 4,
    },
    bodyContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-start',
      padding: AppStylesV2.page_padding + 29,
    },
    titleText: {
      color: AppStylesV2.content_heading,
      textAlign: 'center',
      marginBottom: 5,
      marginTop: 15,
    },
    messageText: {
      color: AppStylesV2.content_body,
      textAlign: 'center',
    },
    animationView: {
      position: 'absolute',
      width: 350,
      height: 300,
      right: I18nManager.isRTL === false ? -10 : null,
      left: I18nManager.isRTL === true ? -10 : null,
      bottom: -30,
    },
  });

export default style;
