import {StyleSheet, ViewStyle} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (
  appStylesV2: typeof AppStylesV2
): {
  content: ViewStyle;
  screenStyle: ViewStyle;
  contentStyle: ViewStyle;
  groupContainer: ViewStyle;
} =>
  StyleSheet.create({
    content: {
      flex: 1,
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: appStylesV2.page_padding / 2,
    },
    screenStyle: {
      flexGrow: 1,
    },
    contentStyle: {
      flex: 1,
      paddingVertical: appStylesV2.page_padding,
    },
    groupContainer: {
      marginTop: appStylesV2.page_padding,
    },
  });
