import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 8,
      paddingHorizontal: 12,
      shadowColor: 'transparent',
      elevation: 0,
      height: 59,
      borderRadius: 12,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    enableCheck: {
      backgroundColor: AppStylesV2.button_secondary,
    },
    disabled: {
      opacity: 0.5,
    },
  });

export default styles;
