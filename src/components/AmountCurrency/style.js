import {StyleSheet, I18nManager} from 'react-native';
import i18n from 'i18next';

const style = StyleSheet.create({
  amountContainer: {
    flexDirection: I18nManager.isRTL === false ? 'row' : 'row-reverse',
  },
  mainContainer: {
    flexDirection: i18n.language === 'ar' ? 'row' : 'row',
    alignItems: 'baseline',
  },
  alignSelf: {
    alignSelf: 'center',
  },
});

export default style;
