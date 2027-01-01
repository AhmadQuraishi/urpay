import {StyleSheet} from 'react-native';
import {DISCLAMIER_TYPES} from 'src/v2/components/molecules/disclaimer/constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: AppStylesV2.page_padding,
      gap: 8,
      borderRadius: AppStylesV2.border_radius,
      backgroundColor: AppStylesV2.background_light_30,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      gap: 8,
    },
    message: {
      flex: 1,
      lineHeight: 16,
    },
    [DISCLAMIER_TYPES.GENERAL]: {
      color: AppStylesV2.content_action,
      backgroundColor: AppStylesV2.background_light_accent,
      borderWidth: 1,
      borderColor: AppStylesV2.content_action,
    },
    [DISCLAMIER_TYPES.SUCCESS]: {
      color: AppStylesV2.content_positive,
      backgroundColor: AppStylesV2.background_light_positive,
      borderWidth: 1,
      borderColor: AppStylesV2.content_positive,
    },
    [DISCLAMIER_TYPES.WARNING]: {
      color: AppStylesV2.content_warning,
      backgroundColor: AppStylesV2.background_light_warning,
      borderWidth: 1,
      borderColor: AppStylesV2.content_warning,
    },
    [DISCLAMIER_TYPES.DANGER]: {
      color: AppStylesV2.content_negative,
      backgroundColor: AppStylesV2.background_light_negative,
      borderWidth: 1,
      borderColor: AppStylesV2.content_negative,
    },
    [DISCLAMIER_TYPES.INFO]: {
      color: AppStylesV2.content_accent,
      backgroundColor: AppStylesV2.background_light_accent,
      borderWidth: 1,
      borderColor: AppStylesV2.content_accent,
    },
    [DISCLAMIER_TYPES.INSURANCE]: {
      color: AppStylesV2.content_accent,
      backgroundColor: AppStylesV2.background_light_accent,
      borderWidth: 1,
      borderColor: AppStylesV2.content_accent,
    },
    icon: {
      alignSelf: 'flex-start',
    },
    textButton: {
      color: AppStylesV2.light,
    },
    actionBtn: {
      padding: 8,
      borderRadius: 8,
      marginLeft: 8,
    },
  });

export default styles;
