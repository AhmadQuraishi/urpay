import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    counterWrapper: {
      alignItems: 'center',
      marginTop: appStylesV2.page_padding * 2,
      gap: appStylesV2.page_padding,
    },
    counterBox: {
      marginTop: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    counterText: {
      color: appStylesV2.content_action,
    },
    hintText: {
      marginTop: 4,
    },
  });

export default styles;
