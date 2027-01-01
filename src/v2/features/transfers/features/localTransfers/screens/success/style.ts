import { StyleSheet } from 'react-native';

import { AppStylesV2 } from 'src/AppV2.style';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    screenStyle: {
      paddingHorizontal: 0,

    },
    childrenContainer: {
      width: '100%',
      paddingTop:20

    },
    cellViewStyle: {
      paddingHorizontal: 0,
    },
    content_heading: appStylesV2.content_heading,
  });

export default styles;
