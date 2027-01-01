import {AppStylesV2Type} from 'src/AppV2.style';
import {StyleSheet} from 'react-native';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    contentContainer: {
      flex: 1,
      justifyContent: 'space-between',
    },
    qrSection: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: AppStylesV2.page_padding,
      gap: 24,
    },
    title: {
      textAlign: 'center',
    },

    qrContainer: {
      width: getScaleSize(200),
      height: getScaleSize(200),
      alignItems: 'center',
      justifyContent: 'center',
    },

    loadingContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

export default styles;
