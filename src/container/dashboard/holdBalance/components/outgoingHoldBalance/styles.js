import {StyleSheet} from 'react-native';

const styles = () =>
  StyleSheet.create({
    currency: {
      marginBottom: 2,
      fontWeight: 'bold',
    },
    pendingBalance: {
      marginTop: 4,
      flexDirection: 'row',
      justifyContent: 'center',
    },
    amountInfo: {
      rowGap: 4,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export default styles;
