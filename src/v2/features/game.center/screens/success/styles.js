import {Dimensions, StyleSheet} from 'react-native';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    screen: {
      flex: 1,
    },
    contentContainer: {
      flex: 1,
      padding: AppStylesV2.page_padding,
      alignItems: 'center',
      gap: 32,
      zIndex: 1,
    },
    confettiLottie: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
      pointerEvents: 'none',
      zIndex: 10,
    },
    content_inverted: AppStylesV2.content_inverted,
    primary_100: AppStylesV2.primary_100,
    primary_300: AppStylesV2.primary_300,
    primary_500: AppStylesV2.primary_500,
    content_tertiary: AppStylesV2.content_tertiary,
  });

export default styles;
