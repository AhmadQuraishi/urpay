import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderRadius: AppStylesV2.border_radius,
      paddingHorizontal: 16,
      paddingVertical: 16,
      backgroundColor: AppStylesV2.background_light,
      // ...AppStylesV2.shadow(),
    },
  });

export default style;
