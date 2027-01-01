import {StyleSheet} from 'react-native';
import type {AppStylesV2Type} from 'src/AppV2.style';

export const style = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    scrollContent: {
      gap: AppStylesV2.page_padding,
    },
    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginHorizontal: AppStylesV2.page_padding,
      paddingTop: 8,
    },
    checkboxLabel: {
      flex: 1,
    },
  });
