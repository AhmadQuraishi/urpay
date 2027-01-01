import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      gap: appStylesV2.page_padding,
    },
    image: {
      width: '100%',
      height: 240,
    },
    card: {
      gap: 12,
    },
    titleLine: {
      width: '50%',
      height: 18,
    },
    line: {
      width: '100%',
      height: 14,
    },
    shortLine: {
      width: '70%',
      height: 14,
    },
  });

export default styles;
