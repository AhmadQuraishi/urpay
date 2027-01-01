import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 24,
      marginHorizontal: 16,
      gap: 12,
    },

    line: {
      flex: 1,
      height: 1,
      backgroundColor: AppStylesV2.border_dark,
    },
  });

export default styles;
