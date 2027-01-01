import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    button: {
      paddingHorizontal: appStylesV2.page_padding,
      backgroundColor: appStylesV2.background_default,
    },
    cancelButton: {
      paddingHorizontal: appStylesV2.page_padding,
      backgroundColor: appStylesV2.background_default,
    },
    spacing: {
      height: 13,
    },
  });

export default styles;
