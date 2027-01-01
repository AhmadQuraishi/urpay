import {StyleSheet} from 'react-native';
import {BUTTON_APPEARANCE, BUTTON_TYPES} from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },

    textAndAmountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
    },
    // Circle Icon
    iconStyle: {
      aspectRatio: 1,
      paddingHorizontal: 0,
      paddingVertical: 0,
    },

    // Button Shape

    [BUTTON_APPEARANCE.SMALL]: {
      gap: 4,
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: AppStylesV2.border_radius_50,
      font: 'XS',
      minHeight: 28,
      icon: {
        height: 18,
        width: 18,
      },
      lineHeight: 16,
    },
    [BUTTON_APPEARANCE.MEDIUM]: {
      gap: 6,
      paddingVertical: 14,
      paddingHorizontal: 18,
      borderRadius: AppStylesV2.border_radius_50,
      font: 'S',
      minHeight: 40,
      icon: {
        height: 16,
        width: 16,
      },
      lineHeight: 16,
    },
    [BUTTON_APPEARANCE.LARGE]: {
      gap: 8,
      paddingVertical: 16,
      paddingHorizontal: 24,
      borderRadius: AppStylesV2.border_radius_50,
      font: 'M',
      minHeight: 56,
      icon: {
        height: 24,
        width: 24,
      },
      lineHeight: 20,
    },
    [BUTTON_APPEARANCE.INPUT_FIELD_BUTTON]: {
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: AppStylesV2.page_padding / 2,
      font: 'XS',
      icon: {
        height: 18,
        width: 18,
      },
    },

    // Button Type
    [BUTTON_TYPES.PRIMARY_DEFAULT]: {
      backgroundColor: AppStylesV2.primary,
      color: AppStylesV2.content_inverted,
    },
    [BUTTON_TYPES.PRIMARY_DISABLED]: {
      backgroundColor: AppStylesV2.button_disabled,
      color: AppStylesV2.content_paragraph,
      // opacity: 0.65,
      // backgroundColor: AppStylesV2.button_disabled,
      // color: AppStylesV2.content_disabled,
    },
    [BUTTON_TYPES.SECONDARY_DISABLED]: {
      backgroundColor: AppStylesV2.button_disabled,
      color: AppStylesV2.content_action,
      // opacity: 0.65,
      // backgroundColor: AppStylesV2.button_disabled,
      // color: AppStylesV2.content_disabled,
    },
    [BUTTON_TYPES.SECONDARY_DEFAULT]: {
      backgroundColor: AppStylesV2.button_secondary,
      color: AppStylesV2.content_action,
    },
    [BUTTON_TYPES.NEGATIVE_STATE]: {
      backgroundColor: AppStylesV2.background_light_negative,
      color: AppStylesV2.content_negative,
    },
    [BUTTON_TYPES.POSITIVE_STATE]: {
      backgroundColor: AppStylesV2.background_light_positive,
      color: AppStylesV2.content_positive,
    },
    [BUTTON_TYPES.SECONDARY_OUTLINE]: {
      borderWidth: 2,
      borderColor: AppStylesV2.border_action,
      color: AppStylesV2.content_action,
    },
    [BUTTON_TYPES.OUTLINED_DISABLED]: {
      borderWidth: 2,
      borderColor: AppStylesV2.button_disabled,
      color: AppStylesV2.content_disabled,
    },
    [BUTTON_TYPES.TERTIARY_DEFAULT]: {
      color: AppStylesV2.content_action_light,
    },
    [BUTTON_TYPES.TERTIARY_DISABLED]: {
      color: AppStylesV2.content_disabled,
    },
    [BUTTON_TYPES.HERO_DEFAULT_1]: {
      color: AppStylesV2.button_primary,
    },
    [BUTTON_TYPES.HERO_DEFAULT_2]: {
      backgroundColor: AppStylesV2.button_primary,
      color: AppStylesV2.content_inverted,
    },

    [BUTTON_TYPES.ICON_BUTTON]: {
      backgroundColor: AppStylesV2.background_light_10,
      color: AppStylesV2.content_inverted,
    },

    [BUTTON_TYPES.TEXT_ACTION]: {
      color: AppStylesV2.content_action_light,
    },
    [BUTTON_TYPES.HEADER_ACTION_ICON]: {
      backgroundColor: AppStylesV2.background_light_10,
      color: AppStylesV2.content_inverted,
    },

    [BUTTON_TYPES.HEADER_DEFAULT_ICON]: {
      color: AppStylesV2.content_tabBar,
    },
    [BUTTON_TYPES.ICON_ACTION]: {
      color: AppStylesV2.light,
    },

    [BUTTON_TYPES.ICON_SECONDARY]: {
      backgroundColor: AppStylesV2.button_inverted,
      color: AppStylesV2.content_body,
    },
    [BUTTON_TYPES.NEGATIVE_DARK_STATE]: {
      backgroundColor: AppStylesV2.cherry_Red,
      color: AppStylesV2.content_inverted,
    },
    [BUTTON_TYPES.NEGATIVE_TEXT_STATE]: {
      color: AppStylesV2.content_negative,
    },
    textStyle: {
      lineHeight: 16,
    },
  });
export default styles;
