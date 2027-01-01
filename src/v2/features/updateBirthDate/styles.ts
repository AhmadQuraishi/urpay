import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    centeredContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    lottie: {
      width: 80,
      height: 80,
    },
    loadingTitle: {
      marginTop: AppStylesV2.page_padding,
    },
    errorContent: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    errorTitle: {
      marginTop: 30,
    },
    errorMessage: {
      marginTop: 30,
    },
  });

export default styles;
