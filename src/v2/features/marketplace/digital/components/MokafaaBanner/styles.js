import {StyleSheet} from 'react-native';
import languageUtil from 'urpay/utils/languageUtil';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.primary_50, //AppStylesV2.primary,
      borderRadius: 16,
    },
    content: {
      paddingVertical: 13,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
    },
    divider: {
      backgroundColor: AppStylesV2.neutrals_500, //AppStylesV2.background_light,
      width: 0.5,
      height: 46,
      marginHorizontal: 16,
    },
    watermarkWrapper: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 54,
      height: 70,
      opacity: 0.1,
    },
    texts: {
      rowGap: 4,
    },
    watermark: {
      flex: 1,
      tintColor: AppStylesV2.primary_200,
      borderTopRightRadius: 16,
    },
    arrowIconWrapper: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 100,
    },
    bannerArrowIcon: {
      transform: [
        {
          rotateY: languageUtil.isRTL() ? '0deg' : '180deg',
        },
      ],
    },
    bannerDescription: {
      letterSpacing: -0.5,
    },
    bannerTitle: {
      letterSpacing: -0.3,
    },
    fill: {
      flex: 1,
    },
  });
export default styles;
