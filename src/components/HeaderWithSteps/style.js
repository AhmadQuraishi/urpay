import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    textContainer: {
      marginTop: 30,
      justifyContent: 'center',
      width: '100%',
      alignSelf: 'center',
      marginBottom: 32,
    },
    message: {
      marginTop: 12,
      color: AppStylesV2.content_paragraph,
    },
  });

export default style;
