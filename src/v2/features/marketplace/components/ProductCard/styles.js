import {StyleSheet} from 'react-native';
import {lightShadow} from 'src/v2/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    button: {
      flex: 1,
    },
    container: {
      flexGrow: 1,
      backgroundColor: AppStylesV2.background_default,
      borderWidth: 1,
      borderColor: AppStylesV2.neutrals_100,
      // padding: 12,
      borderRadius: 12,
      alignItems: 'flex-start',
      // ...lightShadow(),
    },
    cartPlusIcon: {
      ...lightShadow(),
      height: 32,
      width: 32,
      marginTop: -8,
    },
    imageWrapper: {
      width: '100%',
      aspectRatio: 1.2,
      borderRadius: 12,
      overflow: 'hidden',
      position: 'relative',
      backgroundColor: 'transparent',
    },
    image: {
      width: '100%',
      height: '100%',
      // backgroundColor: 'transparent',
    },
    mainText: {
      textAlign: 'left',
      width: '100%',
      minHeight: 40, // Reserve space for 2 lines even if text is only 1 line
    },
    nameWrapper: {
      padding: 12,
      minHeight: 60,
      width: '100%',
      borderBottomEndRadius: 12,
      borderBottomStartRadius: 12,
      backgroundColor: AppStylesV2.background_light,
    },
    brandText: {
      marginTop: 8,
      marginBottom: 2,
      textAlign: 'left',
      width: '100%',
    },
    subText: {
      marginTop: 4,
      textAlign: 'left',
      width: '100%',
    },
    priceAndActionContainer: {
      marginTop: 8,
      width: '100%',
    },
    productPrices: {
      flex: 1,
    },
    startingFromText: {
      marginBottom: 4,
      textAlign: 'left',
      width: '100%',
    },
    priceRow: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    strikethroughView: {
      marginLeft: 8,
      position: 'relative',
    },
    strikethroughLine: {
      position: 'absolute',
      top: '45%',
      left: 0,
      right: 0,
      height: 1,
      backgroundColor: AppStylesV2.content_paragraph,
    },
    strikethroughLineAndroid: {
      top: '27%',
    },
    discountPercentageContainer: {
      // marginLeft: 8,
      flex: 1,
      alignItems: 'flex-end',
      alignSelf: 'center',
    },
    discountPercentage: {
      fontSize: 12,
      fontWeight: 'bold',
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
    topButtonContainer: {
      position: 'absolute',
      width: '100%',
      paddingHorizontal: 8,
      paddingTop: 8,
      justifyContent: 'space-between',
      flexDirection: 'row',
    },
    heartIcon: {
      alignSelf: 'flex-end',
      backgroundColor: AppStylesV2.background_light,
      height: 28,
      width: 28,
      ...lightShadow(),
    },
    appStoreBadge: {
      // position: 'absolute',
      // top: 8,
      // left: 8,
      height: 24,
      alignSelf: 'center',
      backgroundColor: AppStylesV2.neutrals_700,
      opacity: 0.8,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    badgeText: {
      fontSize: 10,
      fontWeight: 'bold',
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
      position: 'absolute',
      top: '46%',
      right: 0,
      marginRight: 17,
      zIndex: 1000,
      width: 28,
      height: 28,
      ...lightShadow({height: 3}),
    },
    bottomButtonHolderAndroid: {
      top: '39%',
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
    badge: {
      // backgroundColor: AppStylesV2.background_dark_50,
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderRadius: AppStylesV2.border_radius_50,
      color: AppStylesV2.content_inverted,
    },
    badgeAndroid: {
      backgroundColor: 'rgba(0,0,0,0.8)',
    },
  });

export default styles;
