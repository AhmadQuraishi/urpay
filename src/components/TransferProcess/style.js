import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const style = (AppStylesV2) =>
  StyleSheet.create({
    closeIconContainer: {
      position: 'absolute',
      right: 10,
      top: 10,
      alignItems: 'flex-end',
      padding: 5,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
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
    padding: {
      paddingLeft: 10,
      paddingRight: 10,
    },
    row: {
      flexDirection: 'row',
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.border_default,
      paddingBottom: 15,
      paddingTop: 15,
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    rowSubHeaderColor: {
      color: AppStylesV2.content_paragraph,
    },
    rowHeaderColor: {
      color: AppStylesV2.content_heading,
    },
    amount: {
      color: AppStylesV2.content_action,
      fontSize: Util.Functions.FontSize(10),
    },
    currency: {
      fontSize: Util.Functions.FontSize(3),
      color: AppStylesV2.content_action,
    },
    footerSection: {
      paddingBottom: 50,
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_default,
    },
  });

export default style;
