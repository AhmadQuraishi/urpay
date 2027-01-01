import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
    },
    title: {
      alignSelf: 'center',
    },
    content: {
      flexGrow: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    cardContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    ticketNumberContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: 8,
    },
    date: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    description: {
      backgroundColor: AppStylesV2.background_light,
      padding: 20,
      borderRadius: 16,
    },

    transActionId: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    closureNoteDate: {
      alignSelf: 'flex-end',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    viewDataAction: {
      marginHorizontal: AppStylesV2.page_padding,
    },
  });
