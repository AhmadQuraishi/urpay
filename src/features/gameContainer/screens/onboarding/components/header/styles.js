import {StyleSheet} from 'react-native';

const style = (AppStyleV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStyleV2.background_default,
    },
    curvedView: {
      overflow: 'hidden',
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 40,
      backgroundColor: AppStyleV2.background_action,
    },
    bgImage: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: -2,
    },
    frImage: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: -1,
    },
    textContainer: {
      flex: 1,
      alignSelf: 'center',
      justifyContent: 'flex-end',
      paddingHorizontal: 16,
      gap: 16,
      paddingBottom: 24,
    },
  });

export default style;
