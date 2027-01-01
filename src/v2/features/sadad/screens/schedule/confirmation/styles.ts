import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    scroll: {
      marginTop: 24,
      flexGrow: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
  });

export default styles;
