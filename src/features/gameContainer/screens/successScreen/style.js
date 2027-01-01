import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    bgImage: {
      flex: 1,
      position: 'absolute',
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
      zIndex: -2,
      backgroundColor: AppStylesV2.background_action,
    },
    confetti: {
      position: 'absolute',
      zIndex: -1,
    },
    itemsContainer: {
      flex: 1,
      justifyContent: 'space-around',
    },
    screenShot: {
      flex: 1,
      justifyContent: 'center',
      alignSelf: 'center',
      display: 'flex',
      zIndex: -99,
    },
  });

export default styles;
