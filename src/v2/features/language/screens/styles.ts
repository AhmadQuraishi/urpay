import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const style = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    content: {
      flex: 1,
    },
    list: {
      flex: 1,
      marginTop: appStylesV2.page_padding / 2,
    },
    header: {
      marginVertical: appStylesV2.page_padding,
      marginHorizontal: appStylesV2.page_padding,
    },
    lineSeparator: {
      height: 1,
      backgroundColor: appStylesV2.border_default,
    },
  });
