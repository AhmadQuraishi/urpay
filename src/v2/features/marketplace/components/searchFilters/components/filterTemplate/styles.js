import {StyleSheet} from 'react-native';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    footerContainer: {
      paddingHorizontal: 16,
      paddingVertical: 16,
      gap: 8,
      flexDirection: 'row',
    },
    primaryButton: {
      flex: 1,
    },

    secondaryButton: {
      flex: 1,
    },
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
      minHeight: getScreenHight(80),
    },
  });

export default styles;
