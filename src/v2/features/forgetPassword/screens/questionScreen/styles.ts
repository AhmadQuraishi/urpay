import {StyleSheet} from 'react-native';
export const style = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: AppStylesV2.page_padding * 2,
    },
    hijriInput: {
      marginRight: 5,
      width: '100%',
    },
    toggleRow: {
      marginTop: AppStylesV2.page_padding,
    },
  });
