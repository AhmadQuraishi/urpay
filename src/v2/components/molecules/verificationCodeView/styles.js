import {StyleSheet} from 'react-native';
import {TEXT_SIZES} from '../../atoms/text/constants';
import i18n from 'src/i18next/i18n';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: i18n.dir() === 'rtl' ? 'row-reverse' : 'row',
      alignItems: 'center',
      gap: 8,
      justifyContent: 'center',
    },
    hiddenInput: {
      position: 'absolute',
      opacity: 0,
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
      zIndex: 10000,
    },
    fieldContainer: {
      minWidth: 64,
      minHeight: 64,
      paddingTop: 4,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
    },
    fieldFilled: {
      borderColor: AppStylesV2.primary,
      textColor: AppStylesV2.content_body,
      borderWidth: 2,
      backgroundColor: AppStylesV2.otp_filled,
    },
    fieldEmpty: {
      backgroundColor: AppStylesV2.otp_empty,
    },
  });

export default styles;
