import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    contentPadding: {
      paddingHorizontal: 16,
    },
    rowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    flex1: {
      flex: 1,
    },
    ticketsList: {
      paddingTop: 8,
      backgroundColor: AppStylesV2.background_default,
    },
    callRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    socialsRow: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      marginTop: 12,
      marginBottom: 24,
      gap: 8,
    },
    socialBtn: {
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
    },
  });
