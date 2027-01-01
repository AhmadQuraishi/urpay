import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      gap: 16,
      marginBottom: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    iconStyle: {
      width: 16,
      height: 16,
    },
    cellContentStyle: {
      height: 66,
    },
    cellStyle: {
      borderRadius: AppStylesV2.border_radius_16,
    },
  });

export default styles;
