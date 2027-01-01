import { StyleSheet } from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    biometricButtonContainer: {
      marginTop: AppStylesV2.page_padding * 3,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    iconColor: AppStylesV2.content_action_light,
    iconBlackColor : AppStylesV2.dark,
    unlinkIconColor: AppStylesV2.content_action,
    unlinkIconBackground: AppStylesV2.content_tertiary,
  });
