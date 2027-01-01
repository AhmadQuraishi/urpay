import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    cardDetails: {
      marginHorizontal: AppStylesV2.page_padding,
      paddingHorizontal: 0,
      overflow: 'hidden',
    },

    headerStyle: {paddingHorizontal: AppStylesV2.page_padding},

    carousel: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      paddingHorizontal: 4,
    },

    productContainer: {
      marginHorizontal: 8,
    },
  });

export default styles;
