import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    buttonsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
      position: 'absolute',
      bottom: 40,
    },
    buttonHalf: {
      flex: 1,
      borderRadius: 100, // Pill shape
    },
  });

export default styles;
