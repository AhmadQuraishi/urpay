import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      backgroundColor: AppStylesV2.background_light,
      flex: 1,
    },
    animationContainer: {
      width: '100%',
      height: 300,
      maxWidth: 400,
    },
    bigText: {
      color: AppStylesV2.content_action,
      marginBottom: 10,
      textAlign: 'center',
    },
    smallText: {
      color: AppStylesV2.content_paragraph,
      marginTop: 20,
      marginBottom: 10,
      textAlign: 'center',
    },

    enableButt: {
      width: '100%',
      marginBottom: 10,
    },
  });

export default style;
