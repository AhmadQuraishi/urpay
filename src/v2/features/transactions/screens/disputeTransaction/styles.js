import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    checkboxSection: {
      marginTop: 20,
      gap:16
    },
    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 20,
    },
    checkboxLabel: {
      marginLeft: 10,
      flex: 1,
    },
    hintText: {
      marginTop: 20,
    },
  });

export default styles;
