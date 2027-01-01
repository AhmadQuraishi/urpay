import {StyleSheet} from 'react-native';
import {lightShadow} from 'src/v2/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      borderRadius: 24,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 24,
      backgroundColor: AppStylesV2.background_light,
      ...lightShadow({
        shadowOpacity: 0.08,
        elevation: 8,
        shadowRadius: 0,
        width: 0,
        height: -5,
        shadowColor: AppStylesV2.background_dark_30,
      }),
    },
    flexRow: {
      flexDirection: 'row',
    },
    alignCenter: {
      alignItems: 'center',
    },
    flexFill: {
      flex: 1,
    },
    colGap10: {
      columnGap: 10,
    },
    mt6: {
      marginTop: 6,
    },
    mt20: {
      marginTop: 20,
    },
    iconWrapper: {
      backgroundColor: AppStylesV2.button_secondary,
      borderRadius: 100,
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
    },
    alignStart: {
      alignItems: 'flex-start',
    },
    spaceBetween: {
      justifyContent: 'space-between',
    },
    oldPriceStyles: {
      textDecorationLine: 'line-through',
      textDecorationStyle: 'solid',
      top: 2,
      opacity: 0.5,
    },
    qtyHolder: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      backgroundColor: AppStylesV2.button_inverted,
    },
    qtyHolderOutOfStock: {
      elevation: 0,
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
    tagHolder: {
      alignSelf: 'flex-start',
      paddingStart: 14,
      paddingBottom: 10,
    },
    circleButtonGreyedOut: {
      backgroundColor: AppStylesV2.base_color_15,
    },
    outOfStockText: {
      letterSpacing: -0.5,
    },
    reducedOpacity: {
      opacity: 0.5,
    },
    categoryName: {
      flex: 1,
    },
    distributedBy: {lineHeight: 14.4, marginTop: 8},
  });
export default styles;
