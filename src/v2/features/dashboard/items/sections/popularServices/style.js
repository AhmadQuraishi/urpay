import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    carousel: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },

    cardDetails: {
      marginHorizontal: AppStylesV2.page_padding,
      paddingHorizontal: 0,
      overflow: 'hidden',
    },

    headerStyle: {paddingHorizontal: AppStylesV2.page_padding},

    itemContainer: {
      justifyContent: 'space-evenly',
    },
  });
