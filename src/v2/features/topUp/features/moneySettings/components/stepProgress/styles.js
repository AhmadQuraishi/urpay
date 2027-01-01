import {StyleSheet} from 'react-native';

export default (AppStylesV2) =>
  StyleSheet.create({
    container: {
      width: '100%',
      paddingTop: 8,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    },
    item: {
      alignItems: 'center',
      justifyContent: 'flex-start',
      flex: 1,
      height: 100,
    },
    circle: {
      width: 42,
      height: 42,
      borderRadius: 21,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
    },
    arrow: {
      width: 32,
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop:12
    },
  });


