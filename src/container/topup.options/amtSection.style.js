import {Platform, StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {},
    inputFieldContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      borderBottomColor: AppStylesV2.border_default,
    },
    focusedInput: {
      borderBottomColor: AppStylesV2.border_secondary,
    },
    inputField: {
      padding: 0,
      borderWidth: 0,
      shadowOpacity: 0,
      borderBottomWidth: 0,
      backgroundColor: 'transparent',
      color: AppStylesV2.content_heading,
      fontSize: Util.Functions.FontSize(25),
      elevation: 0,
      fontWeight: 'bold',
      minWidth: Platform.OS !== 'ios' ? 75 : null,
    },
    currencyLabel: {
      marginTop: 15,
      // alignSelf: 'flex-end',
      color: AppStylesV2.content_heading,
    },
    limitText: {
      marginVertical: 10,
    },
  });

export default style;
