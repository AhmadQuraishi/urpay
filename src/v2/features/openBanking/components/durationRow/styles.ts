import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    durationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginTop: 10,
    },
    durationIconCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: AppStylesV2.button_tertiary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    durationTextContainer: {
      flex: 1,
      gap: 2,
    },
  });

export default styles;
