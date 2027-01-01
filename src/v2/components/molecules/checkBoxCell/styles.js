import {StyleSheet} from 'react-native';

const styles = () =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      marginVertical: 8,
      paddingVertical: 12,
    },
    checkContainer: {
      gap: 16,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
  });

export default styles;
