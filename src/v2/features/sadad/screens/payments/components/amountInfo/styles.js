import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingVertical: 24,
      alignItems: 'center',
      marginBottom: AppStylesV2.page_padding,
    },
    topLabel: {
      flexDirection: 'row',
    },
    button: {
      flexDirection: 'row',
      columnGap: AppStylesV2.page_padding,
      marginTop: AppStylesV2.page_padding,
    },
  });

export default styles;
