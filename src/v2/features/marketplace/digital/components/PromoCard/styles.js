import {StyleSheet} from 'react-native';
import languageUtil from 'urpay/utils/languageUtil';
import {
  PROMO_CARD_BACKGROUND_ICON_HEIGHT,
  PROMO_CARD_BACKGROUND_ICON_WIDTH,
} from './types';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    cardContainer: {
      flex: 1,
      minHeight: 88,
      maxHeight: 100,
      // marginBottom: 16,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: AppStylesV2.page_padding,
      height: '100%',
    },
    backgroundImage: {
      justifyContent: 'center',
      width: '100%',
      height: '100%',
      position: 'absolute',
      transform: [
        {
          scaleX: languageUtil.isRTL() ? -1 : 1,
        },
      ],
      tintColor: AppStylesV2.background_light,
    },
    dots: {
      position: 'absolute',
      right: '28.5%',
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    },

    backgroundImageRTL: {
      transform: [{scaleX: -1}],
    },
    iconContainer: {
      width: 32,
      justifyContent: 'center',
    },
    icon: {
      alignSelf: 'center',
      marginRight: 8,
    },
    textContainerWrapper: {
      justifyContent: 'center',
      flex: 0.7,
      // paddingEnd: 8,
    },
    textContainer: {
      // width: '90%',
      justifyContent: 'center',
      flex: 1,
    },
    validDateContainer: {
      flex: 0.3,
      // marginHorizontal: 16,
      alignContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      justifyContent: 'center',
    },
    tagsContainer: {
      marginTop: 6,
      alignSelf: 'center',
    },
    selectedBackgroundStyles: {
      tintColor: AppStylesV2.background_light,
    },
    offerTagImageBackground: {
      height: PROMO_CARD_BACKGROUND_ICON_HEIGHT,
      width: PROMO_CARD_BACKGROUND_ICON_WIDTH,
      position: 'absolute',
      transform: [
        {
          scaleX: languageUtil.isRTL() ? -1 : 1,
        },
      ],
    },
  });

export default styles;
