import {StyleSheet} from 'react-native';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    categoryButton: {
      alignItems: 'center',
      justifyContent: 'flex-start',
      marginEnd: 24,
    },
    content_paragraph: AppStylesV2.content_paragraph,

    unSelectedCategory: {
      width: getScaleSize(76),
      minHeight: getScaleSize(76),
      borderRadius: AppStylesV2.border_radius_12,
      gap: 16,
    },
    imageStyle: {
      borderRadius: AppStylesV2.border_radius_12,
    },
    selectedCategory: {
      width: getScaleSize(94),
      minHeight: getScaleSize(116),
      borderRadius: AppStylesV2.border_radius_12,
      gap: 6,
    },
    selectedImageSize: getScaleSize(94),
    unSelectedImageSize: getScaleSize(75),
  });

export default styles;
