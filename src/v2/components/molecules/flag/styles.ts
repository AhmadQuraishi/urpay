import {AppStylesV2} from 'src/AppV2.style';
import {StyleSheet} from 'react-native';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    container: {
      overflow: 'hidden',
      borderRadius: appStylesV2.border_radius_50,
    },
  });

export default styles;
