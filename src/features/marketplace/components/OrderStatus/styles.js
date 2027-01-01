import {StyleSheet} from 'react-native';

export default (AppStylesV2) =>
  StyleSheet.create({
    tag: {paddingVertical: 6, paddingRight: 8, paddingLeft: 4},
    processingStyle: {
      backgroundColor: AppStylesV2.background_light_warning,
      color: AppStylesV2.content_warning,
    },
    partiallyRefundedStyle: {
      backgroundColor: AppStylesV2.button_secondary,
      color: AppStylesV2.content_action,
    },
    refundedStyle: {
      backgroundColor: AppStylesV2.background_light_positive,
      color: AppStylesV2.content_positive,
    },
    inProgressStyle: {
      backgroundColor: AppStylesV2.background_light_warning,
      color: AppStylesV2.content_warning,
    },
  });
