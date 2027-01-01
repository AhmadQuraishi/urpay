import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    cardContainer: {
      paddingHorizontal: appStylesV2.page_padding,
    },
  });

export default styles;
