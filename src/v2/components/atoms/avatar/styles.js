import { StyleSheet } from 'react-native';
import {
  AVATAR_SIZES,
  BADGE_ICON,
  BADGE_SIZES,
  BADGE_TYPE,
  ICON_SIZE,
} from './constants';
import { getScaleSize } from 'urpay/utils/dimensionsUtil';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      position: 'relative',
      alignItems: 'center',
      justifyContent: 'center',
    },
    mainContainer: {
      position: 'relative',
      alignItems: 'center',
      justifyContent: 'center',
    },
    circleContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 1000,
      position: 'relative',
    },
    [AVATAR_SIZES.XXS]: {
      width: 24,
      height: 24,
      borderRadius: 12,
      fontSize: 'XS',
    },
    iconContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    placeholderContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    // Small avatar: 42px
    [AVATAR_SIZES.SMALL]: {
      width: 42,
      height: 42,
      borderRadius: 21,
      fontSize: 'XS',
    },

    // Medium avatar: 56px
    [AVATAR_SIZES.MEDIUM]: {
      width: getScaleSize(42),
      height: getScaleSize(42),
      borderRadius: 28,
      fontSize: 'S',
    },

    // MediumI avatar: 65px
    [AVATAR_SIZES.MEDIUM_I]: {
      width: getScaleSize(56),
      height: getScaleSize(56),
      borderRadius: 65,
      fontSize: 'S',
    },

    // Large avatar: 88.5px
    [AVATAR_SIZES.LARGE]: {
      width: getScaleSize(65),
      height: getScaleSize(65),
      borderRadius: 44.25,
      fontSize: 'M',
    },

    // Large avatar: 120px
    [AVATAR_SIZES.XLARGE]: {
      width: getScaleSize(88),
      height: getScaleSize(88),
      borderRadius: 60,
      fontSize: 'M',
    },
    iconColor: AppStylesV2.primary,
    textColor: AppStylesV2.content_inverted,
    badgeContainer: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1,
    },
    [BADGE_SIZES.SMALL + BADGE_TYPE]: {
      width: 16,
      height: 16,
      borderRadius: 8,
      backgroundColor: AppStylesV2.background_light,
      borderWidth: 2,
      borderColor: AppStylesV2.background_light,
      bottom: 0,
      right: 0,
    },

    [BADGE_SIZES.LARGE + BADGE_TYPE]: {
      width: 24,
      height: 24,
      borderRadius: 16,
      backgroundColor: AppStylesV2.background_light,
      borderWidth: 4,
      borderColor: AppStylesV2.background_light,
      bottom: 0,
      right: -2,
    },
    [BADGE_SIZES.LARGE + BADGE_ICON]: {
      width: 22,
      height: 22,
    },
    [BADGE_SIZES.SMALL + BADGE_ICON]: {
      width: 14,
      height: 14,
    },
    border: {
      borderColor: AppStylesV2.primary,
      borderWidth: 1,
    },
    [ICON_SIZE.small]: {
      width: 56,
      height: 56,
    },
    [ICON_SIZE[AVATAR_SIZES.XXS]]: {
      width: 32,
      height: 32,
    },
    [ICON_SIZE.medium]: {
      width: 88,
      height: 88,
    },
    [ICON_SIZE.mediumI]: {
      width: 88,
      height: 88,
    },
    [ICON_SIZE.large]: {
      width: 88,
      height: 88,
    },
  });

export default style;
