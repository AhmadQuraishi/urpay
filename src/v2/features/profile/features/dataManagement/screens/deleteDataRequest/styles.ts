import { StyleSheet } from 'react-native';

import type { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      alignItems: 'center',
      paddingTop: appStylesV2.page_padding / 2,
      gap: appStylesV2.page_padding * 1.5,
    },
    illustration: {
      width: '100%',
      maxWidth: 300,
      height: 300,
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      maxWidth: '100%',
      aspectRatio: 1,
    },
    message: {
      width: '100%',
      alignItems: 'center',
      gap: appStylesV2.page_padding,
    },
    description: {
      maxWidth: 304,
      color: appStylesV2.content_paragraph,
    },
  });

export default styles;
