import { StyleSheet } from 'react-native';
import { getScaleSize } from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      gap: 32,
      marginTop: 32,
    },
    extraTopSpacing: {
      marginTop: 32 + getScaleSize(50) * 2,
    },
    image: {
      borderRadius: 16,
    },
    textContainer: {
      alignItems: 'center',
      gap: 18,
      width: '100%',
    },
    title: {
      textAlign: 'center',
    },
    description: {
      textAlign: 'center',
      color: AppStylesV2.content_paragraph,
      maxWidth: getScaleSize(304),
    },
    termsList: {
      gap: 12,
      width: '100%',
      paddingHorizontal: 16,
    },
    termCheckbox: {
      alignItems: 'flex-start',
    },
    termTextWrapper: {
      flex: 1,
    },
  });

export default styles;
