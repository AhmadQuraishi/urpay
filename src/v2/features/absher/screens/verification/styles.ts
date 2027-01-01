import {StyleSheet} from 'react-native';
import type {AppStylesV2Type} from 'src/AppV2.style';

export const style = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: AppStylesV2.page_padding,
      gap: AppStylesV2.page_padding,
    },
    timerSection: {
      alignItems: 'center',
      gap: 8,
    },
  });
