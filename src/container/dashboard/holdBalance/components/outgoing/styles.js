import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    list: {
      flexGrow: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    indicator: {
      marginVertical: AppStylesV2.page_padding,
      justifyContent: 'center',
      alignItems: 'center',
    },
    cardTitle: {
      marginTop: 24,
    },
    buttons: {
      position: 'absolute',
      left: AppStylesV2.page_padding,
      right: AppStylesV2.page_padding,
    },
  });

export default styles;
