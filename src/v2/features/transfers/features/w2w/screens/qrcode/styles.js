import {StyleSheet} from 'react-native';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    footer: {
      padding: getScaleSize(2),
      gap: 16,
    },
    background_dark: AppStylesV2.background_dark,
    background_default: AppStylesV2.background_default,
  });

export default styles;
