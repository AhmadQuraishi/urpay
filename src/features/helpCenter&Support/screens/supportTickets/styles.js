import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
    },
    title: {
      alignSelf: 'center',
    },
    content: {
      flexGrow: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    button: {
      marginVertical: 32,
      marginHorizontal: AppStylesV2.page_padding,
      overflow: 'hidden',
    },
  });
