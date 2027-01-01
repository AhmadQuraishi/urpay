import {StyleSheet, I18nManager, Platform} from 'react-native';
// TODO: add dynamic colors to support multi themes using AppStylesV2
const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      maxWidth: 'auto',
      flexDirection: 'row',
      borderRadius: 50,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'flex-start',
      paddingHorizontal: 12,
      paddingVertical: 4,
    },
    containerWithIcon: {
      paddingVertical: 6,
      gap: 1,
    },

    selectedStyle: {
      backgroundColor: AppStylesV2.background_action,
      color: AppStylesV2.content_inverted,
    },
    activeStyle: {
      backgroundColor: AppStylesV2.button_secondary,
      color: AppStylesV2.content_action,
    },
    completedStyle: {
      backgroundColor: AppStylesV2.background_light_positive,
      color: AppStylesV2.content_positive,
    },
    pendingStyle: {
      backgroundColor: AppStylesV2.background_light_warning,
      color: AppStylesV2.content_warning,
    },
    canceledStyle: {
      backgroundColor: AppStylesV2.background_light_negative,
      color: AppStylesV2.content_negative,
    },
    disabledStyle: {
      backgroundColor: AppStylesV2.border_default,
      color: AppStylesV2.content_disabled,
    },
  });

export default styles;
