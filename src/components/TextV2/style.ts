import {StyleSheet, I18nManager} from 'react-native';

const style = StyleSheet.create({
  fontFamily: {
    fontFamily: I18nManager.isRTL === true ? 'SF Arabic' : 'SF Pro',
  },
  bold: {
    fontWeight: I18nManager.isRTL === true ? '800' : '600',
  },
  regular: {
    fontWeight: I18nManager.isRTL === true ? '500' : '500',
  },
  light: {
    fontWeight: I18nManager.isRTL === true ? '400' : '400',
  },
  riyal: {
    fontFamily: I18nManager.isRTL ? 'UrpayAR' : 'Urpay-EN',
  },
});

export default style;
