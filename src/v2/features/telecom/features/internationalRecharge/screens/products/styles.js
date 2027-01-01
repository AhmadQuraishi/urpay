import {StyleSheet} from 'react-native';

const styles = AppStylesV2 =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
     
      marginBottom: 8,
    },
    headerIconContainer: {

      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      
    },
    headerIcon: {
      marginLeft: 8,
    },
    rightContainer: {
      alignItems: 'flex-end',
    },
    itemContainer: {
      marginBottom: 8,
    },
    listContent: {
      paddingBottom: 100,
    },
    itemSeparator: {
        height: 16,
    },
  });

export default styles;

