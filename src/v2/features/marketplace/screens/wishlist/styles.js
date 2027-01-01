import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    contentContainerStyle: {
      paddingTop: 0,
    },
    pageSpace: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    rowWrapperStyle: {
      columnGap: 12,
      paddingBottom: 12,
    },
    transparentItem: {
      flex: 1,
    },
    mb18: {
      marginBottom: 18,
    },
    listStyle: {
      backgroundColor: 'transparent',
      paddingTop: 0,
    },
    productCardContainer: {
      maxWidth: '50%',
    },
  });

export default styles;
