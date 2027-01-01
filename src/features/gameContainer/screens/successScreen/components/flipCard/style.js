import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
    },
    card: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      backfaceVisibility: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardBack: {
      position: 'absolute',
      top: 0,
      backfaceVisibility: 'hidden',
    },
  });

export default styles;
