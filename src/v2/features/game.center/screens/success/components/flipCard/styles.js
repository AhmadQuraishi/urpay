import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    flipContainer: {
      width: '100%',
      height: 208,
      marginBottom: 40,
    },
    cardFace: {
      width: '100%',
      height: '100%',
      borderRadius: 12,
      backgroundColor: AppStylesV2.primary_600,
      padding:12
    },
    cardBack: {
      position: 'absolute',
      top: 0,
      left: 0,
    },
  });

export default styles;
