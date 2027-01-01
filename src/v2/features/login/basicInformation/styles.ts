import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      marginTop: AppStylesV2.field_top_padding,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    inputField: {
      marginTop: AppStylesV2.page_padding,
    },
  });
