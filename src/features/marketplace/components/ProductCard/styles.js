import {StyleSheet} from 'react-native';
import {lightShadow} from 'src/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    button: {
      flexShrink: 1,
    },
    container: {
      flexGrow: 1,
      backgroundColor: AppStylesV2.background_light,
      padding: 10,
      borderRadius: 12,
      alignItems: 'center',
      ...lightShadow(),
    },
    imageWrapper: {
      width: '100%',
      aspectRatio: 143 / 92,
      borderRadius: 12,
      overflow: 'hidden',
    },
    imageWrapperHorizontal: {
      flex: 1,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    mainText: {
      textAlign: 'left',
      width: '100%',
    },
    nameWrapper: {
      marginTop: 8,
      minHeight: 36,
      width: '100%',
    },
    subText: {
      marginTop: 4,
      textAlign: 'left',
      width: '100%',
    },
    priceAndActionContainer: {
      flexDirection: 'row',
      marginTop: 8,
      alignItems: 'center',
    },
    productPrices: {
      flex: 2,
    },
    amountStyle: {
      textDecorationLine: 'line-through',
      textDecorationStyle: 'solid',
      top: 2,
    },
    currencyStyle: {
      textDecorationLine: 'line-through',
      textDecorationStyle: 'solid',
      marginBottom: -1,
    },
    smallSpace: {
      paddingStart: 2,
    },
    heartButtonContainer: {position: 'absolute', top: 2, right: 8},
    heartIcon: {
      backgroundColor: AppStylesV2.button_primary,
      //AppStylesV2.opacity_black_3_10,
    },
    priceWrapper: {
      position: 'absolute',
      top: 10,
      left: 14,
    },

    flexRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      columnGap: 2,
    },
    reducedOpacity: {
      opacity: 0.5,
    },
    greyedOut: {
      backgroundColor: AppStylesV2.neutrals_200,
    },
    outOfStockTagHolder: {
      position: 'absolute',
      bottom: 8,
      right: 8,
    },
    outOfStockTag: {
      paddingVertical: 4,
      paddingStart: 4,
    },
    bottomButtonHolder: {
      width: 28,
      height: 28,
    },
    lottieLoader: {
      width: 28,
      height: 28,
    },
    bottomIconStyles: {
      marginHorizontal: 0,
      marginVertical: 0,
    },
    iconViewStyles: {
      backgroundColor: AppStylesV2.button_primary,
    },
    productAddedIconViewStyles: {
      backgroundColor: AppStylesV2.chips_active_background,
    },
    tagHolder: {
      position: 'absolute',
      bottom: 8,
      right: 8,
    },
    alignStart: {
      alignItems: 'flex-start',
      alignSelf: 'flex-start',
    },
    strickThrough: {
      position: 'absolute',
      top: '55%',
      height: 2,
      backgroundColor: AppStylesV2.neutrals_500,
      opacity: 0.7,
    },
  });

export default styles;
