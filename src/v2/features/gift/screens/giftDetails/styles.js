import {StyleSheet} from 'react-native';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    imageCard: {
      overflow: 'hidden',
      backgroundColor: 'red',
    },
    themeImage: {
      flex: 1,
    },

    messageCard: {
      backgroundColor: AppStylesV2.background_disabled,
    },
    messageText: {
      paddingVertical: 8,
    },
    messageContent: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    giftInfoCard: {},
    giftInfoCellContent: {},
    divider: {},
    recipientCell: {
      gap: 0,
    },
    content_paragraph: AppStylesV2.content_paragraph,
    content_body: AppStylesV2.content_body,
    content_inverted: AppStylesV2.content_inverted,
  });

export default styles;
