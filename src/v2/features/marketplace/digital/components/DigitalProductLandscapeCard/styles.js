import {lightShadow} from 'src/v2/features/marketplace/util';
import {Util} from 'urpay/utils/index';

const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    image: {
      borderTopLeftRadius: AppStylesV2.border_radius,
      borderBottomLeftRadius: AppStylesV2.border_radius,
      width: 120,
      height: '100%',
    },
    imageBackground: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 14,
    },
    contentContainer: {
      borderRadius: 16,
      height: 120,
      justifyContent: 'center',
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      paddingLeft: 0,
      paddingVertical: 0,
      // ...lightShadow({
      //   width: 3,
      //   height: 3,
      //   elevation: 6,
      //   shadowColor: Util.Functions.IsIOS()
      //     ? AppStylesV2.background_dark_10
      //     : AppStylesV2.background_dark_60,
      // }),
    },
    blueThemeBG: {
      backgroundColor: AppStylesV2.background_light_10,
      borderWidth: 1,
      borderColor: AppStylesV2.content_tertiary + '1A',
    },
    defaultThemeBG: {
      backgroundColor: AppStylesV2.background_light,
    },
    rightContent: {
      flex: 1,
      // marginLeft: 8,
      padding: 12,
      justifyContent: 'space-between',
    },
    rightContentWith2Lines: {
      paddingVertical: 10,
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
    discountedCurrencyStyle: {
      marginBottom: 2,
    },
    flexRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    categoryName: {
      marginTop: 4,
    },
    originalPriceSpacer: {
      height: 2,
    },
    priceAmountCompact: {
      marginVertical: Util.Functions.IsIOS() ? 0 : -10,
    },
    qtyWrapper: {
      position: 'absolute',
      top: 0,
      right: 10,
      backgroundColor: AppStylesV2.button_secondary,
      borderRadius: 100,
      alignItems: 'center',
      justifyContent: 'center',
      width: 24,
      height: 24,
    },
    qtyText: {
      fontSize: 14,
      color: AppStylesV2.content_action,
    },
    containedWidth: {
      maxWidth: '85%',
    },
  });
export default styles;
