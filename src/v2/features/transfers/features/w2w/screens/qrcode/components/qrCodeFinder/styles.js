import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    },
    finder: {
      borderRadius: 4,
    },
    warningContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      padding: AppStylesV2.page_padding,
      zIndex: 10,
    },
    warningText: {
      textAlign: 'center',
    },
    content_inverted: AppStylesV2.content_inverted,
  });

export default styles;
