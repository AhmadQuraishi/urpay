import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: appStylesV2.page_padding,
    },
    inputWrapper: {
      marginVertical: 10,
    },
  });

export default styles;
