import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexGrow: 0,
      // marginVertical: AppStylesV2.page_padding / 2,
      gap: AppStylesV2.page_padding,
    },
    // Segment variant styles
    segmentContainer: {
      flexDirection: 'row',
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius_50,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      marginHorizontal: AppStylesV2.page_padding,
    },
    segmentChip: {
      minHeight: 48,
      alignSelf: 'stretch',
      // overflow: 'hidden',
    },
    segmentUnselectedChip: {
      borderWidth: 0,
    },
  });
export default styles;
