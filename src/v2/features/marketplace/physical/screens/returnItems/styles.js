import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    list: {
      backgroundColor: 'transparent',
      paddingTop: 0,
      marginBottom: 12,
    },
    listContainer: {paddingHorizontal: 2},
    selectItemsSectionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingTop: 24,
      alignItems: 'center',
    },
    selectButton: {
      borderRadius: 100,
    },
    ineligibleItemsFooterContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginLeft: 12,
      paddingTop: 10,
      paddingBottom: 12,
    },
  });
