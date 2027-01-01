import {StatusBar, StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    wrapper: {
      paddingHorizontal: 8,
    },
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    AdditionDriverContainer: {
      height: 74,
      borderRadius: 16,
      borderStyle: 'dashed',
      borderWidth: 1,
      borderColor: AppStylesV2.border_action,
      alignItems: 'center',
      alignContent: 'center',
      justifyContent: 'center',
      marginVertical: 24,
      flexDirection: 'row',
    },
    driverCompContainer: {
      alignContent: 'flex-start',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      flexDirection: 'row',
      gap: 8,
      marginTop: 32,
    },
    driverIcon: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 8,
    },
    dividerLine: {
      justifyContent: 'center',
      alignItems: 'center',
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 1,
      marginVertical: 5,
      width: '100%',
    },
  });

export default styles;
