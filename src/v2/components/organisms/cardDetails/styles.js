import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
      gap: AppStylesV2.page_padding,
    },
    selectAll: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    cellContent: {
      paddingHorizontal: 0,
      paddingVertical: 12,
    },
    skeleton: {
      height: 65,
    },
  });

export default styles;
