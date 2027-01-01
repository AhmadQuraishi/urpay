import { StyleSheet } from 'react-native';

import type { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      flex: 1,
      alignItems: 'center',
      paddingTop: appStylesV2.page_padding / 2,
    },
    illustration: {
      width: '100%',
      maxWidth: 343,
      aspectRatio: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    message: {
      width: '100%',
      alignItems: 'center',
      gap: appStylesV2.page_padding,
      marginTop: appStylesV2.page_padding * 1.5,
    },
    description: {
      width: '100%',
      maxWidth: 304,
    },
  });

export default styles;
