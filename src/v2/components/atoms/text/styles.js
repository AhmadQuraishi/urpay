import {I18nManager, StyleSheet} from 'react-native';
import {ALIGNMENTS, WEIGHTS} from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    riyal: {
      fontFamily: I18nManager.isRTL ? 'UrpayAR' : 'Urpay-EN',
      includeFontPadding: false
    },

    [WEIGHTS.LIGHT]: {
      fontWeight: '400',
    },
    [WEIGHTS.REGULAR]: {
      fontWeight: '500',
    },
    [WEIGHTS.BOLD]: {
      fontWeight: '600',
    },
    [WEIGHTS.BOLDER]: {
      fontWeight: '700',
    },

    [ALIGNMENTS.START]: {
      textAlign: 'left',
    },
    [ALIGNMENTS.CENTER]: {
      textAlign: 'center',
    },
    [ALIGNMENTS.END]: {
      textAlign: 'right',
    },
  });

export default styles;
