import {StyleSheet} from 'react-native';
import {
  RADIO_SIZE,
  RADIO_STATES,
  RADIO_HORIZANTAL_ALIGN,
  RADIO_TYPES,
} from './constants';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    // Base container
    radioContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    container: {
      flexDirection: 'row',
      textAlign: 'left',
      alignItems: 'center',
      minHeight: 44,
      gap: 8,
      padding: AppStylesV2.page_padding,
    },
    containerWithSelectionBackground: {
      flexDirection: 'row',
      textAlign: 'left',
      alignItems: 'center',
      minHeight: 44,
      gap: 8,
      padding: AppStylesV2.page_padding,
    },
    selectedContainer: {
      backgroundColor: AppStylesV2.button_tertiary,
      borderRadius: 16,
    },
    [RADIO_HORIZANTAL_ALIGN.END]: {
      flexDirection: 'row',
    },
    [RADIO_HORIZANTAL_ALIGN.START]: {
      flexDirection: 'row-reverse',
    },
    // Size configurations
    [RADIO_SIZE.SMALL]: {outer: 16, inner: 6, borderWidth: 2},
    [RADIO_SIZE.MEDIUM]: {outer: 20, inner: 8, borderWidth: 2},
    [RADIO_SIZE.LARGE]: {outer: 24, inner: 10, borderWidth: 2},

    [RADIO_TYPES.PRIMARY]: {
      // State-based container styles
      [RADIO_STATES.SELECTED]: (sizeConfig) => ({
        width: sizeConfig.outer,
        height: sizeConfig.outer,
        borderRadius: sizeConfig.outer / 2,
        borderWidth: 6,
        borderColor: AppStylesV2.border_action,
        opacity: 1,
      }),
      [RADIO_STATES.UNSELECTED]: (sizeConfig) => ({
        width: sizeConfig.outer,
        height: sizeConfig.outer,
        borderRadius: sizeConfig.outer / 2,
        borderWidth: 2,
        borderColor: AppStylesV2.border_action,
        opacity: 1,
      }),
      [RADIO_STATES.DISABLED]: (sizeConfig) => ({
        width: sizeConfig.outer,
        height: sizeConfig.outer,
        borderRadius: sizeConfig.outer / 2,
        borderWidth: 6,
        borderColor: AppStylesV2.content_disabled,
        opacity: 1,
      }),
      [RADIO_STATES.DISABLED_SELECTED]: (sizeConfig) => ({
        width: sizeConfig.outer,
        height: sizeConfig.outer,
        borderRadius: sizeConfig.outer / 2,
        borderWidth: 2,
        borderColor: AppStylesV2.content_disabled,
        opacity: 1,
      }),
    },
    [RADIO_TYPES.SECONDARY]: {
      // State-based container styles
      [RADIO_STATES.SELECTED]: (sizeConfig) => ({
        width: sizeConfig.outer,
        height: sizeConfig.outer,
        borderRadius: sizeConfig.outer / 2,
        borderWidth: sizeConfig.borderWidth,
        borderColor: AppStylesV2.button_secondary,
        backgroundColor: AppStylesV2.button_secondary,
        opacity: 1,
        inner: {
          width: sizeConfig.inner,
          height: sizeConfig.inner,
          borderRadius: sizeConfig.inner / 2,
          backgroundColor: AppStylesV2.background_action,
        },
      }),
      [RADIO_STATES.UNSELECTED]: (sizeConfig) => ({
        width: sizeConfig.outer,
        height: sizeConfig.outer,
        borderRadius: sizeConfig.outer / 2,
        borderWidth: sizeConfig.borderWidth,
        borderColor: AppStylesV2.button_secondary,
        backgroundColor: AppStylesV2.background_light,
        opacity: 1,
        inner: {
          width: sizeConfig.inner,
          height: sizeConfig.inner,
          borderRadius: sizeConfig.inner / 2,
          backgroundColor: 'transparent',
        },
      }),
      [RADIO_STATES.DISABLED]: (sizeConfig) => ({
        width: sizeConfig.outer,
        height: sizeConfig.outer,
        borderRadius: sizeConfig.outer / 2,
        borderWidth: sizeConfig.borderWidth,
        borderColor: AppStylesV2.neutrals_300,
        backgroundColor: AppStylesV2.background_default,
        opacity: 1,
        inner: {
          width: sizeConfig.inner,
          height: sizeConfig.inner,
          borderRadius: sizeConfig.inner / 2,
          backgroundColor: AppStylesV2.background_default,
        },
      }),
      [RADIO_STATES.DISABLED_SELECTED]: (sizeConfig) => ({
        width: sizeConfig.outer,
        height: sizeConfig.outer,
        borderRadius: sizeConfig.outer / 2,
        borderWidth: sizeConfig.borderWidth,
        borderColor: AppStylesV2.neutrals_300,
        backgroundColor: AppStylesV2.neutrals_300,
        opacity: 1,
        inner: {
          width: sizeConfig.inner,
          height: sizeConfig.inner,
          borderRadius: sizeConfig.inner / 2,
          backgroundColor: AppStylesV2.background_default,
        },
      }),
    },
  });

export default styles;
