import { StyleSheet } from 'react-native';

import type { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    cards: {
      paddingTop: appStylesV2.page_padding / 2,
      gap: appStylesV2.page_padding,
    },
    cardContent: {
      minHeight: 64,
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: appStylesV2.page_padding * 0.875,
    },
    title: {
      color: appStylesV2.content_body,
    },
  });

export default styles;
