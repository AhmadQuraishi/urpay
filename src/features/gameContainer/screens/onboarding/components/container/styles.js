import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_light,
      borderColor: AppStylesV2.border_action,
      borderRadius: AppStylesV2.border_radius,
      borderWidth: 1,
      marginHorizontal: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: AppStylesV2.page_padding * 2,
    },
  });

export default styles;
