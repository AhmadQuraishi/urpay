import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      justifyContent: 'space-around',
      alignContent: 'space-around',
      marginBottom: 50,
    },
    card: {
      marginEnd: AppStylesV2.page_padding / 2,
    },
    carousel: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'flex-start',
    },

    memberCard: {
      gap: 4,
      alignItems: 'center',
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
