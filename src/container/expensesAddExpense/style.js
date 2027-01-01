import {Platform, StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
      marginTop: 15,
    },
    balanceContainer: {
      alignItems: 'center',
      paddingVertical: 40,
    },
    addExpenseCard: {
      flex: 1,
      flexWrap: 'wrap',
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 15,
      borderRadius: AppStylesV2.border_radius,
    },
    addExpenseText: {
      paddingLeft: 15,
      color: AppStylesV2.primary_600,
    },
    addExpenseModalCard: {
      flexDirection: 'row',
      padding: AppStylesV2.page_padding,
      paddingVertical: 20,
      justifyContent: 'space-between',
    },
    addExpenseBalanceContainer: {
      alignItems: 'center',
    },
    inputField: {
      // margin: 0,
      // padding: 0,
      // borderWidth: 0,
      // shadowOpacity: 0,
      // borderBottomWidth: 0,
      // backgroundColor: 'transparent',
      // color: AppStylesV2.primary_600,
      // fontSize: Util.Functions.FontSize(15),
      // fontWeight: 'bold',
      // elevation: 0,
      alignItems: 'center',
    },
    actionsContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      alignContent: 'center',
      justifyContent: 'space-evenly',
      margin: 10,
    },
    actionStyle: {
      width: '23%',
    },
    amount: {
      lineHeight: 16,
      alignContent: 'center',
    },
    currency: {
      padding: 0,
      color: AppStylesV2.content_paragraph,
    },
    inputFieldContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.content_paragraph,
      paddingHorizontal: 40,
    },
    focusedInput: {
      borderBottomColor: AppStylesV2.secondary_yellow,
    },
    currencyLabel: {
      marginBottom: 12,
    },
    limitText: {
      marginVertical: 10,
    },
    container: {
      flex: 1,
    },
    item: {
      marginBottom: 30,
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    rowStyle: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 5,
      alignItems: 'center',
    },
    item_name: {
      flex: 1,
      flexDirection: 'column',
      marginLeft: 10,
    },
    item_image: {
      overflow: 'hidden',
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 20,
    },
    item_image_Icon: {},
    item_leftIconsContainer: {
      marginLeft: 'auto',
      flexDirection: 'row-reverse',
      alignItems: 'center',
    },
    notFoundText: {
      alignSelf: 'center',
      color: AppStylesV2.content_paragraph,
    },
    actionButt: {
      width: 80,
      borderWidth: 1,
      borderColor: AppStylesV2.content_heading,
      marginRight: 5,
    },
    amountInputField: {
      padding: 0,
      borderWidth: 0,
      shadowOpacity: 0,
      borderBottomWidth: 0,
      backgroundColor: 'transparent',
      color: AppStylesV2.content_heading,
      fontSize: Util.Functions.FontSize(30),
      elevation: 0,
      minWidth: Platform.OS !== 'ios' ? 75 : null,
    },
    currencyLabel2: {
      marginTop: 20,
      // alignSelf: 'flex-end',
      color: AppStylesV2.content_heading,
    },

    mainItemContainer: {
      flex: 1,
      flexDirection: 'row',
      marginVertical: 7.5,
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingBottom: 10,
      borderBottomColor: AppStylesV2.border_default,
    },
  });

export default style;
