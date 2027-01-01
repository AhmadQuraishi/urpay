import {StyleSheet} from 'react-native';
import { INFO_MODAL_TYPE } from './constants';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: 20,
      justifyContent: 'center',
      alignItems: 'center',
      gap: 16,
    },
    contentContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    icon: {},
    title: {
      marginBottom: 16,
    },
    iconColor: AppStylesV2.content_action,


    [INFO_MODAL_TYPE.DEFAULT]: {
      color: AppStylesV2.content_accent,
      backgroundColor: AppStylesV2.background_light_accent,
    },

    [INFO_MODAL_TYPE.SUCCESS]: {
      color: AppStylesV2.content_positive,
      backgroundColor: AppStylesV2.background_light_positive,
    },

    [INFO_MODAL_TYPE.ERROR]: {
      color: AppStylesV2.content_negative,
      backgroundColor: AppStylesV2.background_light_negative,
    },

    [INFO_MODAL_TYPE.WARNING]: {
      color: AppStylesV2.content_warning,
      backgroundColor: AppStylesV2.background_light_warning,
    },
    [INFO_MODAL_TYPE.CUSTOM]: {}
  });

export default styles;
