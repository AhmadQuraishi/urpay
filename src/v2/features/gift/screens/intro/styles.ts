import {StyleSheet} from 'react-native';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    spacer: {
      height: 20,
    },
    textCell: {
      paddingHorizontal: 16,
      alignItems: 'center',
    },
    lottieStyle: {
      width: getScaleSize(311),
      height: getScaleSize(343),
    },
    textContainer: {
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    content_heading: AppStylesV2.content_heading,
    content_paragraph: AppStylesV2.content_paragraph,
  });

export default styles;
