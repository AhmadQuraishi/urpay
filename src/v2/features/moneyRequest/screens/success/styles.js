import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    childrenContainer: {
      paddingHorizontal: 16,
    },
    dashedSeparator: {
      height: 1,
      borderStyle: 'dashed',
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      marginVertical: 16,
    },
    cellViewStyle: {
      paddingVertical: 8,
    },
    transparentBg: {
      backgroundColor: 'transparent',
    },
    multiContactsContainer: {
      padding: 16,
    },
    contactRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 8,
    },
  });

export default styles;
