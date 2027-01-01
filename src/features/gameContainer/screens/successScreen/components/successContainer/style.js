import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    textContainer: {
      alignItems: 'center',
      gap: AppStylesV2.page_padding,
    },
    rankBanner: {position: 'absolute', alignSelf: 'center', top: -70},
  });

export default styles;
