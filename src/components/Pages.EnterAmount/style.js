import {StyleSheet, Platform} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
    },
    textinput: {
      position: 'absolute',
      top: 0,
      left: -100,
      right: 0,
      bottom: 0,
      zIndex: -1,
      opacity: Platform.OS === 'android' ? 0 : 1,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
      borderBottomWidth: 1,
      paddingBottom: 10,
      borderBottomColor: AppStylesV2.border_default,
    },
    infoContainer: {
      padding: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
    },

    moneySectionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      height: 150,
    },
    moneyContainer: {
      // paddingTop: 30,
      flex: 1,
      paddingHorizontal: 5,
    },
    moneyFieldBorder: {
      borderTopWidth: 1,
      borderTopColor: AppStylesV2.border_default,
      marginTop: 10,
    },
    butt: {
      marginTop: 20,
      width: '95%',
      alignSelf: 'center',
    },
    splitBillItemContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 20,
    },
    splitBillItemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    splitBillItemCurrency: {
      position: 'absolute',
      right: 5,
      top: 5,
      zIndex: 5,
    },

    limitInfo_tb_container: {
      flexDirection: 'column',
      marginTop: 30,
    },
    limitInfo_tb_row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 1,
      paddingVertical: 10,
    },
    rowWithIcon: {
      justifyContent: 'space-between',

      paddingBottom: 5,
      borderBottomColor: AppStylesV2.border_default,
    },
    rowNoBorder: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
    },
  });
