import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_light,
      borderWidth: 1,
      borderColor: AppStylesV2.background_light,
    },
    mainContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flex: 1,
    },
    withRadius: {
      borderRadius: 16,
    },
    withBorder: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
  });
