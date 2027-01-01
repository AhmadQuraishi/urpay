import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: AppStylesV2?.background_light,
      borderRadius: AppStylesV2.border_radius_50,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      padding: 2,
      gap: 0,
      flex: 1,
      paddingHorizontal: 4,
    },
    chip: {
      flex: 1,
      // overflow: 'hidden',
      minHeight: 48,
    },
    unSelectedChip: {
      borderWidth: 0,
    },
  });

export default styles;
