import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    card: {
      marginTop: appStylesV2.page_padding,
    },
    switchButtonCard: {
      marginTop: appStylesV2.page_padding,
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: appStylesV2.page_padding,
    },
    currencyContainer: {
      opacity: 1,
    },
    opacity: {
      opacity: appStylesV2.disabled_opacity,
    },
  });
