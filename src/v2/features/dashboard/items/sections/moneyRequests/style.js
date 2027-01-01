import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      justifyContent: 'space-around',
      alignContent: 'space-around',
      marginBottom: 50,
    },
    card: {
      // marginEnd: AppStylesV2.page_padding / 2,
    },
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

export default styles;
