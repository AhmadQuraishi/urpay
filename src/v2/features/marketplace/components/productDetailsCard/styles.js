import {lightShadow} from 'src/v2/features/marketplace/util';
import {getScaleSize, getScreenWidth} from 'urpay/utils/dimensionsUtil';

const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    flexFill: {
      flex: 1,
    },
    containerStyle: {
      paddingHorizontal: 12,
      paddingVertical: AppStylesV2.page_padding,
    },
    wrapper: {
      flex: 1,
      ...lightShadow({
        elevation: 8,
        shadowColor: AppStylesV2.background_dark_30,
      }),
      borderWidth: 0.1,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
    },
    mainContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingTop: 16,
    },
    container: {
      paddingHorizontal: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
    },
    flexRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    justifySpaceBetween: {
      justifyContent: 'space-between',
    },
    productName: {
      flex: 1,
      maxWidth: '70%',
      lineHeight: 24,
    },
    favWrapper: {
      backgroundColor: AppStylesV2.button_secondary,
      borderRadius: 100,
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
    },
    categoryName: {
      paddingTop: 10,
    },
    quantityAndPrice: {
      paddingTop: 24,
    },
    divider: {
      height: 1,
      marginVertical: 23,
      opacity: 0.1,
      backgroundColor: AppStylesV2.content_heading,
    },
    description: {
      paddingTop: 16,
      paddingBottom: 160,
    },
    oldPriceStyles: {
      textDecorationLine: 'line-through',
      textDecorationStyle: 'solid',
      top: 2,
      opacity: 0.5,
    },
    amountStyles: {
      top: 2,
    },
    outOfStockTagHolder: {
      alignSelf: 'flex-start',
      paddingStart: 14,
      paddingBottom: 6,
    },
    outOfStockTag: {
      paddingTop: 5,
      paddingBottom: 5,
      paddingStart: 2,
      paddingEnd: 6,
    },
    reducedOpacity: {
      opacity: 0.5,
    },
    tagHolder: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      // alignSelf: 'flex-start',
      // paddingStart: 14,
      // paddingBottom: 10,
    },
    circleButtonGreyedOut: {
      backgroundColor: AppStylesV2.base_color_15,
    },
    outOfStockText: {
      letterSpacing: -0.5,
    },
    circleViewStyles: {
      padding: 0,
      backgroundColor: 'transparent',
      borderRadius: 0,
      right: -1,
    },
    circleViewMinusStyles: {
      right: undefined,
      left: -1,
    },
    qtyHolder: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      backgroundColor: AppStylesV2.button_inverted,
    },
    qtyHolderOutOfStock: {
      elevation: 0,
    },
    colGap10: {
      columnGap: 10,
    },
    mb16: {
      marginBottom: 16,
    },
    imageStyles: {
      width: getScreenWidth(90),
      height: getScaleSize(88),
      borderRadius: AppStylesV2.border_radius,
    },
    oneItemImageStyle: {
      width: '100%',
    },
    indicatorContainer: {
      direction: 'ltr',
      marginTop: 10,
    },
  });

export default styles;
