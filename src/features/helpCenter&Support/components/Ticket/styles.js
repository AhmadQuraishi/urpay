import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    cardContainer: {
      borderRadius: 16,
      marginHorizontal: AppStylesV2.page_padding,
      marginBottom: 16,
      justifyContent: 'center',
      padding: 0,
      paddingTop: 8,
      paddingHorizontal: 0,
    },
    ticketContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    ticketDetails: {
      flex: 1,
      paddingHorizontal: 16,
    },
    status: {
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
