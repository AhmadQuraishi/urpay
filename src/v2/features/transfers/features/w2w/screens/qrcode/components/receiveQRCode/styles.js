import {StyleSheet} from 'react-native';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_default,
    },

    userName: {},
    userIBAN: {
      marginTop: 4,
    },
    qrCodeContainer: {
      marginTop: 24,
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      width: getScaleSize(240),
      height: getScaleSize(240),
    },
    qrSvg: {
      width: '100%',
      height: '100%',
    },
    description: {
      marginTop: 32,
    },
    optionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 43,
      gap: 16,
    },
    content_inverted: AppStylesV2.content_inverted,
    button_action: AppStylesV2.button_action,
    content_action: AppStylesV2.content_action,
    content_heading: AppStylesV2.content_heading,
    content_body: AppStylesV2.content_body,
    content_paragraph: AppStylesV2.content_paragraph,
  });

export default styles;
