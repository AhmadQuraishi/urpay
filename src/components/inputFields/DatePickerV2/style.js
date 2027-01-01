import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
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
      backgroundColor: AppStylesV2.background_light,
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
      backgroundColor: AppStylesV2.background_light,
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
