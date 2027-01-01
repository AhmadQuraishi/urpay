import {StyleSheet} from 'react-native';

const styles = () =>
  StyleSheet.create({
    input: {
      marginBottom: 0,
    },
    amountText: {
      flexDirection: 'row',
      alignSelf: 'center',
      justifyContent: 'center',
    },
    progressBar: {
      marginTop: 24,
      paddingHorizontal: 40,
      marginBottom: 8,
      alignItems: 'center',
    },
    borderRadius: {
      borderRadius: 5,
    },
    info: {
      marginLeft: 4,
    },
  });

export default styles;
