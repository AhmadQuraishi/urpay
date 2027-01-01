import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      paddingBottom: 140,
      backgroundColor: AppStylesV2.background_light,
    },
    container: {
      // paddingHorizontal: AppStylesV2.page_padding,
      flex: 1,
      rowGap: 16,
    },
    reducedOpacity: {
      opacity: 0.5,
    },
    bottomSheetStyle: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
  });

export default styles;
