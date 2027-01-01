import { StyleSheet } from 'react-native';

import type { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    previewHeader: {
      alignItems: 'flex-start',
      padding: appStylesV2.page_padding,
    },
    cards: {
      gap: appStylesV2.page_padding,
      paddingTop: appStylesV2.page_padding / 2,
    },
    card: {
      backgroundColor: appStylesV2.background_light,
      borderRadius: appStylesV2.border_radius_16,
    },
    headerBtn: {
      paddingHorizontal: 0,
      padding: 0,
      minHeight: undefined,
      backgroundColor: 'transparent',
      marginBottom: 16,
    },
  });

export default styles;
