import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    flexRow: {
      flexDirection: 'row',
    },
    alignCenter: {
      alignItems: 'center',
    },
    flexFill: {
      flex: 1,
    },
    spaceBetween: {
      justifyContent: 'space-between',
    },
    dropShadow: {
      width: '100%',
      height: 64,
      marginTop: -64,
    },
    mb16: {
      marginBottom: 16,
    },
  });
export default styles;
