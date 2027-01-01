import {StyleSheet} from 'react-native';

const styles = appStylesV2 =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: appStylesV2.page_padding,
      paddingBottom: appStylesV2.page_padding,
    },
    lottie: {
      width: 80,
      height: 80,
    },
  });

export default styles;
