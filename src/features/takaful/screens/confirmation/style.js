import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollView: {
      marginTop: 24,
      paddingBottom: 200,
      flexGrow: 1,
    },
    bottom: {
      position: 'absolute',
      paddingHorizontal: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_default,
      bottom: 0,
      left: 0,
      right: 0,
    },
  });

export default styles;
