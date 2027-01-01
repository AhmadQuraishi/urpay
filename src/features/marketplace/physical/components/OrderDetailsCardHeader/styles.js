import {StyleSheet} from 'react-native';

export default (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 16,
    },
    leftContainer: {
      gap: 7,
    },
    shipmentIdContainer: {
      flexDirection: 'row',
      gap: 5,
      alignItems: 'center',
    },
    deliveryContainer: {
      flexDirection: 'row',
      gap: 5,
    },
    labelText: {
      fontWeight: '500',
      color: AppStylesV2.content_paragraph,
    },
    valueText: {
      fontWeight: '500',
      color: AppStylesV2.content_body,
    },
    copyIcon: {
      alignSelf: 'center',
      width: 14,
      height: 14,
    },
    copyContainer: {
      backgroundColor: 'transparent',
      width: 14,
      height: 14,
      marginStart: -8,
    },
    deliveredStatus: {
      backgroundColor: AppStylesV2.background_light_positive,
      color: AppStylesV2.content_positive,
    },
    placedStyle: {
      backgroundColor: AppStylesV2.background_light_warning,
      color: AppStylesV2.content_warning,
    },
    outForDeliveryStyle: {
      backgroundColor: AppStylesV2.button_secondary,
      color: AppStylesV2.content_action,
    },
    refundedStyle: {
      backgroundColor: AppStylesV2.background_light_positive,
      color: AppStylesV2.content_positive,
    },
  });
