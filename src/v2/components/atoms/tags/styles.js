import {StyleSheet} from 'react-native';
import {TAG_TYPE} from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      borderRadius: AppStylesV2.border_radius,
      paddingHorizontal: AppStylesV2.page_padding / 2,
      paddingVertical: AppStylesV2.page_padding / 4,
    },

    [TAG_TYPE.SELECTED]: {
      backgroundColor: AppStylesV2.background_action,
      color: AppStylesV2.content_inverted,
    },
    [TAG_TYPE.ACTIVE]: {
      backgroundColor: AppStylesV2.button_secondary,
      color: AppStylesV2.content_action,
    },
    [TAG_TYPE.COMPLETED]: {
      backgroundColor: AppStylesV2.background_light_positive,
      color: AppStylesV2.content_positive,
    },
    [TAG_TYPE.PENDING]: {
      backgroundColor: AppStylesV2.background_light_warning,
      color: AppStylesV2.content_warning,
    },
    [TAG_TYPE.CANCELED]: {
      backgroundColor: AppStylesV2.background_light_negative,
      color: AppStylesV2.content_negative,
    },
    [TAG_TYPE.DISABLED]: {
      backgroundColor: AppStylesV2.border_default,
      color: AppStylesV2.content_disabled,
    },
    [TAG_TYPE.DARK]: {
      backgroundColor: AppStylesV2.background_dark,
      color: AppStylesV2.content_inverted,
    },
  });

export default styles;
