import {StyleSheet, I18nManager, Platform} from 'react-native';

const arFontName = (weight: 'bold' | 'medium' | 'regular') => {
  if (Platform.OS === 'ios') {
    return `SFArabic-${weight}`;
  } else {
    return 'SF-Arabic';
  }
};

const style = StyleSheet.create({
  arabicFontFamily: {},
  bold: {
    fontWeight: I18nManager.isRTL === true ? '800' : '600',
  },
  regular: {
    fontWeight: I18nManager.isRTL === true ? '500' : '500',
  },
  light: {
    fontWeight: I18nManager.isRTL === true ? '400' : '400',
  },
});

export default style;
