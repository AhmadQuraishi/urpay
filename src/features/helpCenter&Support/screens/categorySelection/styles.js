import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
    },
    content: {
      paddingHorizontal: AppStylesV2.page_padding,
      flex: 1,
    },
    button: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
  });
