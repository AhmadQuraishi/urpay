import { StyleSheet } from 'react-native';
import type { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    card: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: appStylesV2.border_default,
    },
    expandableContent: {
      overflow: 'hidden',
    },
    measurementContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      opacity: 0,
    },
    detailsContent: {
      paddingHorizontal: appStylesV2.page_padding,
      paddingBottom: appStylesV2.page_padding,
    },
    divider: {
      height: 1,
      backgroundColor: appStylesV2.border_default,
      marginBottom: appStylesV2.page_padding,
    },
  });

export default styles;
