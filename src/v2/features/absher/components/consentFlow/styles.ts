import {StyleSheet} from 'react-native';
import type {AppStylesV2Type} from 'src/AppV2.style';

export const style = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      gap: AppStylesV2.page_padding,
    },
    heroAvatar: {
      alignSelf: 'center',
    },
  });
