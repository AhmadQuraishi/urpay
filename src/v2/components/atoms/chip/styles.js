import {StyleSheet} from 'react-native';
import {CHIP_STATUS} from './constants';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      borderRadius: AppStylesV2.border_radius_50,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 12,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: 4,
      minHeight: 40,
    },
    skeletonPlaceHolder: {height: 40, width: 96},
    [CHIP_STATUS.SELECTED]: {
      backgroundColor: AppStylesV2.dark,
      color: AppStylesV2.light,
    },
    [CHIP_STATUS.UNSELECTED]: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      backgroundColor: AppStylesV2.background_light,
      color: AppStylesV2.content_paragraph,
    },
    image: {
      width: 16,
      height: 16,
    },
    imageContainer: {
      width: 16,
      height: 16,
      position: 'relative',
    },
    selectedImageBorder: {
      borderWidth: 1.5,
      borderColor: 'white',
      borderRadius: 24,
    },
  });
export default style;
