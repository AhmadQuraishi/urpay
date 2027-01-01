import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flex: 1,
    },
    iconStyle: {
      borderRadius: AppStylesV2.border_radius_50,
      aspectRatio: 1,
      paddingVertical: 8,
      paddingHorizontal: 12,
      justifyContent: 'center',
    },

    ['small.text']: 12,
    ['medium.text']: 14,
    ['large.text']: 16,
    labelContainer: {
      gap: 4,
    },
  });

export default styles;
