import {StyleSheet, Platform} from 'react-native';
import {CARD_SHADOW_STYLES} from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      borderRadius: AppStylesV2.border_radius_16,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding,
      marginBottom: 1,
      backgroundColor: AppStylesV2.background_light,
    },

    [CARD_SHADOW_STYLES.S]: {
      ...Platform.select({
        ios: {
          shadowColor: AppStylesV2.primary_shadow,
          shadowOffset: {width: 0, height: 1},
          shadowOpacity: 0.05,
          shadowRadius: 2.5,
        },
        android: {
          elevation: 1,
        },
      }),
    },
    [CARD_SHADOW_STYLES.M]: {
      ...Platform.select({
        ios: {
          shadowColor: AppStylesV2.primary_shadow,
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.05,
          shadowRadius: 2.5,
        },
        android: {
          elevation: 1,
        },
      }),
    },
    [CARD_SHADOW_STYLES.L]: {
      ...Platform.select({
        ios: {
          shadowColor: AppStylesV2.primary_shadow,
          shadowOffset: {width: 0, height: 8},
          shadowOpacity: 0.1,
          shadowRadius: 16,
        },
        android: {
          elevation: 1,
        },
      }),
    },
    [CARD_SHADOW_STYLES.XL]: {
      ...Platform.select({
        ios: {
          shadowColor: AppStylesV2.primary_shadow,
          shadowOffset: {width: 0, height: 20},
          shadowOpacity: 0.16,
          shadowRadius: 24,
        },
        android: {
          elevation: 1,
        },
      }),
    },
    [CARD_SHADOW_STYLES.NONE]: {
      shadowColor: 'transparent',
      shadowOffset: {width: 0, height: 0},
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
  });
export default styles;
