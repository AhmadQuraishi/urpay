import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_primary,
    },
    contentContainer: {
        paddingBottom: 100, // For sticky footer
    },
    cell: {
        marginBottom: 16,
        marginHorizontal: 20, // Standard margin
    },
    rightContainer: {
      gap: 4,
      alignItems: 'flex-end',
    },
    bottomContainer: {
      flexDirection: 'row',
      gap: 4,
      marginTop: 4
    },
    itemSeparator: {
        height: 16,
    },
  });

export default styles;

