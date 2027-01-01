import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 10,
    },
    slider: {
      backgroundColor: AppStylesV2.background_default,
      justifyContent: 'space-between',
      borderTopStartRadius: 24,
      borderTopEndRadius: 24,
    },
  });

export default styles;
