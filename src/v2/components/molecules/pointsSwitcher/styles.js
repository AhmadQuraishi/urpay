import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      width: '100%',
      marginVertical: 20,
    },
    inputWrapper: {
      width: '100%',
      marginBottom: 8,
    },
    switcherContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: 16,
    },
    border: {
      borderWidth: 1,
      borderColor: AppStylesV2.background_dark_5,
      flex: 1,
    },
    switchIcon: {
      marginHorizontal: 10,
    },
    convertedContainer: {
      alignItems: 'center',
      marginBottom: 12,
    },
    conversionRateText: {
      marginTop: 8,
    },
  });

export default styles;
