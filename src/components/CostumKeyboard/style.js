//@flow
import {StyleSheet, I18nManager} from 'react-native';

export const Style = StyleSheet.create({
  containerStyle: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    minHeight: 0,
  },
});
