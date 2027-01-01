import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      rowGap: AppStylesV2.page_padding,
    },
    ctaContainer: {
      columnGap: 12,
    },
  });

export default styles;
