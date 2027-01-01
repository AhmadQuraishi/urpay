import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      height: 50,
      overflow: 'hidden',
      alignItems: 'flex-start',
      justifyContent: 'center',
      marginTop: 20,
    },
    message: {
      color: AppStylesV2.content_body,
    },
  });

export default style;
