import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      borderRadius: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding / 2,
      shadowColor: AppStylesV2.background_light,
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 1,
      backgroundColor: AppStylesV2.background_light,
    },

    selected: {
      borderWidth: 2,
      borderRadius: AppStylesV2.page_padding,
      borderColor: AppStylesV2.primary,
    },

    unSelected: {},
  });
export default styles;
