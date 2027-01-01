import {StyleSheet, I18nManager} from 'react-native';
import {Util} from 'urpay/utils';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    inputContainer: {
      justifyContent: 'center',
      alignItems: 'baseline',
      color: AppStylesV2.content_heading,
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      gap: 4,
    },
    input: {
      flex: 1,
      position: 'absolute',
      maxWidth: Util.Functions.GetDeviceDimensions().width - 150,
      minWidth: 50,
      color: 'transparent',
      opacity: 0,
      zIndex: 2,
    },
    riyal: {
      fontFamily: I18nManager.isRTL ? 'UrpayAR' : 'Urpay-EN',
      includeFontPadding: false,
    },
    inputWrapper: {
      position: 'relative',
    },
    valuesContainer: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      gap: 4,
      alignItems: 'baseline',
    },
  });

export default styles;
