import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.page_padding,
      padding: AppStylesV2.page_padding,
      gap: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    header: {
      marginBottom: 12,
    },
    item: {
      marginBottom: AppStylesV2.page_padding,
    },
  });

export default styles;
