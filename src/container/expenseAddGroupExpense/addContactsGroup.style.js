import {StyleSheet} from 'react-native';

export const Style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      backgroundColor: AppStylesV2.background_light,
      alignItems: 'center',

      borderRadius: AppStylesV2.border_radius,
    },
  });
