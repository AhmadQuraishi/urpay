import {StyleSheet, I18nManager} from 'react-native';
import {Util} from 'urpay/utils';

const style = (AppStylesV2) =>
  StyleSheet.create({
    screenContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    tilesRowTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingTop: 32,
      gap: 8,
    },
    tilesRowBottom: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingTop: 8,
      gap: 8,
    },
    tileWrapper: {
      flex: 1,
    },
    tileCard: {
      width: '100%',
      height: 114,
    },
    frequentContainer: {
      flex: 1,
    },
    frequentHeaderContainer: {
      marginHorizontal: AppStylesV2.page_padding,
      marginTop: 30,
      marginBottom: 15,
    },
    addBeneficiaryCardHeader: {
      flexDirection: 'row-reverse',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    addBeneficiaryCard: {
      padding: 0,
      marginBottom: 0,
    },
    addBeneficiaryCardContent: {
      padding: 0,
    },
    newNumberCard: {
      flexDirection: 'column',
      overflow: 'hidden',
      padding: 15,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      borderRadius: AppStylesV2.border_radius,
    },
    newNumberCardInnerContainer: {
      flexDirection: 'row-reverse',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    summaryItemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 4,
    },
    line: {
      backgroundColor: 'transparent',
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 1,
      marginTop: 20,
      marginBottom: 20,
    },
    fieldStyle: {
      marginTop: 20,
    },

    headerColor: {
      color: AppStylesV2.content_action,
    },
    headerAmtStyle: {
      fontSize: Util.Functions.FontSize(8),
    },
    headerCurrencyStyle: {
      fontSize: Util.Functions.FontSize(1),
    },
    currencyOptionsContainer: {
      flexDirection: 'row',
      width: '100%',
      borderRadius: AppStylesV2.border_radius,
      borderWidth: 1,
      height: 70,
      paddingVertical: 20,
      paddingHorizontal: 10,
      borderColor: AppStylesV2.border_default,
      marginTop: AppStylesV2.page_padding,
    },
    transferOptionsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      borderRadius: AppStylesV2.border_radius,
      //borderWidth: 1,
      height: 123,
      ...AppStylesV2.shadow(),
    },
    optionsTitle: {
      color: AppStylesV2.content_heading,
      marginBottom: 6,
    },
    item: {
      alignItems: 'center',
      flexDirection: 'row',
    },
    item_name: {
      flex: 1,
      flexDirection: 'column',
      marginLeft: 10,
      paddingRight: 20,
    },
    item_leftIconsContainer: {
      marginLeft: 'auto',
      flexDirection: 'row-reverse',
      alignItems: 'center',
    },
    optionsSubTitle: {
      color: AppStylesV2.content_paragraph,
    },
    detailsOptionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 19,
      height: 60,
    },
    detailsOptionlabel: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    rightArrow: {
      transform: [
        {
          rotateZ: I18nManager.isRTL ? '180deg' : '0deg',
        },
      ],
    },
    mainContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
    },
    squracilViwe: {
      width: '100%',
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

export default style;
