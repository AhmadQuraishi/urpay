import { StyleSheet } from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    sliderContainer: {
      overflow: 'hidden',
      paddingHorizontal: 0,
    },
    imageWrapper: {
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    imageWithBG: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 16,
    },
  });
export default styles;
