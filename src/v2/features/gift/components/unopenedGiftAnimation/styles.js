import {StyleSheet} from 'react-native';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    unopenedGiftContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    unopenedGiftTextContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    unopenedGiftTitle: {
      textAlign: 'center',
    },
    unopenedGiftTouchable: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    unopenedGiftImageContainer: {
      width: getScaleSize(343),
      height: getScaleSize(200),
      marginTop: 35,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      alignSelf: 'center',
    },
    unopenedGiftImage: {
      width: '100%',
      height: '100%',
      borderRadius: getScaleSize(16),
    },
    unopenedGiftFirstLottieContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2,
    },
    unopenedGiftFirstLottie: {
      width: getScaleSize(343),
      height: getScaleSize(200),
    },
    unopenedGiftSecondLottieContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 3,
    },
    unopenedGiftSecondLottie: {
      width: getScaleSize(343),
      height: getScaleSize(200),
    },
  });

export default styles;
