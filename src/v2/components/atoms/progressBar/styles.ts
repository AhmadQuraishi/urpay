import {StyleSheet} from 'react-native';

const styles = () =>
  StyleSheet.create({
    // Row so the fill sits at the start edge (RTL-aware via flexDirection).
    track: {
      width: '100%',
      flexDirection: 'row',
      overflow: 'hidden',
    },
  });

export default styles;
