import {StyleSheet} from 'react-native';
import type {AppStylesV2Type} from 'src/AppV2.style';

export const style = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: AppStylesV2.page_padding * 1.5,
      marginBottom: AppStylesV2.page_padding * 1.5,
      gap: AppStylesV2.page_padding,
    },
    item: {
      justifyContent: 'center',
      alignItems: 'center',
      flexShrink: 1,
      flex: 1,
      gap: 5,
      minWidth: 0,
    },
    label: {
      flexShrink: 1,
    },
  });
