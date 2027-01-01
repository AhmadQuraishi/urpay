import {StyleSheet} from 'react-native';

const styles = () =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 5,
    },
    timeText: {
      fontVariant: ['tabular-nums'],
    },
  });

export default styles;
