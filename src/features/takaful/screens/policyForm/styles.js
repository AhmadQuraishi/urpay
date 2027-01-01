import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      marginBottom: 0,
    },
    pageContainer: {
      flex: 1,
    },
    swicher:{
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginTop: 3,
    },
  });
export default styles;
