import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flex: 1,
      borderRadius: appStylesV2.border_radius_16,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: 140,
    },
    info: {
      paddingHorizontal: 10,
      paddingVertical: 16,
      gap: 8,
    },
    titleLine: {
      width: '80%',
      height: 14,
    },
    subtitleLine: {
      width: '60%',
      height: 12,
    },
    priceLine: {
      width: '40%',
      height: 16,
    },
  });

export default styles;
