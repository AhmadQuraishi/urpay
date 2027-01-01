import {I18nManager, StyleSheet, View} from 'react-native';
import {Util} from 'urpay/utils';

const style = (AppStylesV2) => {
  const inputFieldHeight = AppStylesV2.inputHeight;
  StyleSheet.create({
    mainContainer2: {
      alignItems: 'center',
    },
    mainContainer: {
      justifyContent: 'flex-start',
      backgroundColor: AppStylesV2.background_default,
      paddingBottom: 40,
      zIndex: 99,
    },
    inputFieldContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.content_paragraph,
      paddingHorizontal: 40,
    },
    title: {
      marginVertical: 10,
    },
    focusedInput: {
      borderBottomColor: AppStylesV2.secondary_yellow,
    },
    inputField: {
      borderWidth: 0,
      shadowOpacity: 0,
      borderBottomWidth: 0,
      backgroundColor: 'transparent',
      color: AppStylesV2.content_body,
      fontSize: Util.Functions.FontSize(15),
      elevation: 0,
    },
    currencyLabel: {
      marginBottom: 12,
    },
    limitText: {
      marginVertical: 10,
    },
    field: {
      marginBottom: 10,
      shadowOffset: {width: 0, height: 0},
      width: '100%',
      shadowRadius: 5,
      opacity: 1,
      elevation: Util.Functions.IsIOS() ? 1 : 0,

      height: inputFieldHeight,
      fontSize: inputFieldHeight / 3.3,
      borderRadius: 4,
      paddingHorizontal: 15,
      borderColor: AppStylesV2.border_default,
      borderWidth: 1,
      backgroundColor: AppStylesV2.background_light,
      textAlign: I18nManager.isRTL ? 'right' : 'left',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexDirection: 'row',
    },
    label: {
      textAlign: 'left',
      // marginBottom: 8,
      // marginLeft: 2,
      color: AppStylesV2.content_paragraph,
    },
    topIconContainer: {
      marginTop: -69,
      marginBottom: 20,
      zIndex: 10,
    },
    topIconCircle: {
      position: 'absolute',
      top: 10,
      left: 70,
      width: 60,
      height: 60,
      borderRadius: 60 / 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    exchangeValue: {
      margin: 15,
    },
    conversionBalance: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 10,
    },
  });
};

export default style;
