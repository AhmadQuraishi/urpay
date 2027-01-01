import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      backgroundColor: AppStylesV2.primary,
      padding: 12,
    },
    content: {
      flexGrow: 1,
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 8,
    },
  });

export default styles;
