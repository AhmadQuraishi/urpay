import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const _inputFieldHeight = 40;
const style = (AppStylesV2) =>
  StyleSheet.create({
    inputLabel: {
      color: AppStylesV2.content_body,
    },
    inputLabelActive: {
      position: 'absolute',
      top: 0,
      marginLeft: 5,
      color: AppStylesV2.content_positive,
      fontSize: 13,
    },
    inputValue: {
      opacity: 1,
      paddingLeft: 5,
      height: _inputFieldHeight,
      fontSize: Util.Functions.FontSize(4),
      borderRadius: 4,
      paddingHorizontal: 15,
    },
    validationMessage: {
      marginTop: 5,
      marginLeft: 10,
      fontSize: 11,
      color: AppStylesV2.content_negative,
    },
    iosPickerModal: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundColor: AppStylesV2.background_dark_10,
    },
    iosPicker: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      backgroundColor: AppStylesV2.background_default,
    },
    cancelContainer: {
      alignItems: 'flex-end',
      backgroundColor: AppStylesV2.background_light,
    },
    cancelLabel: {
      color: AppStylesV2.content_action,
      padding: 10,
    },
    androidCardContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    androidPicker: {
      maxHeight: '80%',
      width: '95%',
      backgroundColor: AppStylesV2.background_default,
      borderRadius: 2,
    },
    androidScroll: {
      paddingTop: 10,
      paddingBottom: 10,
    },
    androidPickerText: {
      alignItems: 'flex-start',
      padding: 10,
    },
  });

export default style;
