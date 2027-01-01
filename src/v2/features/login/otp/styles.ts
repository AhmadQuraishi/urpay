import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    content: {
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
      justifyContent: 'center',
    },
  });
