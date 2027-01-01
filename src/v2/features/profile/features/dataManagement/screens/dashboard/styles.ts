import { StyleSheet } from 'react-native';

import type { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    cards: {
      paddingTop: appStylesV2.page_padding / 2,
      gap: 8,
    },
  });

export default styles;
