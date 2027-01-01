import {StyleSheet, I18nManager} from 'react-native';
import i18n from 'i18next';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: i18n.language === 'ar' ? 'row-reverse' : 'row',
      gap: 2,
      alignItems: 'center',
    },
    sarCurrencyContainer: {
      flexDirection: 'row',
      direction: I18nManager.isRTL ? 'rtl' : 'ltr',
    },
    symbolContainer: {},
    amountContainer: {
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'center',
      alignItems: 'baseline',
    },
    amountText: {
      textAlign: I18nManager.isRTL ? 'left' : 'right',
      fontWeight: '700',
      fontFamily: 'FF-Pro',
    },
    decimalText: {
      fontWeight: '700',
      fontFamily: 'FF-Pro',
    },
    currencyText: {
      alignSelf: 'center',
    },
    riyal: {
      fontFamily: I18nManager.isRTL ? 'UrpayAR' : 'Urpay-EN',
      fontWeight: '700',
      alignSelf: 'center',
      includeFontPadding: false,
    },
  });

export default styles;
