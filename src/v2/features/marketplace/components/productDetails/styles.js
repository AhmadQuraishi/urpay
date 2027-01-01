import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    floatButton: {
      overflow: 'hidden',
      borderRadius: 16,
      width: '100%',
      height: 56,
      alignItems: 'center',
    },
    fill: {
      flex: 1,
    },
    fullOpacity: {
      opacity: 1,
    },
    addToCartIcon: {
      width: 58,
      height: 56,
    },
    footerChildrenContainer: {
      backgroundColor: AppStylesV2.background_light,
      paddingHorizontal: 15,
      paddingTop: 16,
      borderTopEndRadius: AppStylesV2.border_radius,
      borderTopStartRadius: AppStylesV2.border_radius,
      borderTopColor: AppStylesV2.border_default,
      borderTopWidth: 1,
      borderRightWidth: 1,
      borderLeftWidth: 1,
      borderColor: AppStylesV2.border_default,
    },

    footerStyle: {
      backgroundColor: AppStylesV2.background_light,
      borderTopEndRadius: 16,
      borderTopStartRadius: 16,
    },
    justifySpaceBetween: {
      justifyContent: 'space-between',
    },
    flexRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    quantityAndPrice: {
      paddingTop: 24,
    },
    reducedOpacity: {
      opacity: 0.5,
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
    bottomSheetStyle: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
    priceContainer: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    oldPriceContainer: {
      justifyContent: 'center',
    },
    oldPriceStrikethrough: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: 1,
      backgroundColor: AppStylesV2.content_paragraph,
    },
  });

export default styles;
