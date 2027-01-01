import {StyleSheet, I18nManager} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: I18nManager.isRTL === false ? 'row' : 'row-reverse',
    },
    amount: {
      color: AppStylesV2.content_body,
    },
    currency: {
      color: AppStylesV2.content_body,
    },
    reverse: {
      flexDirection: 'row-reverse',
    },
  });

export default style;
