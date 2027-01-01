import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      gap:8
    },
    wrapContainer: {
      flexWrap: 'wrap',
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
      paddingHorizontal: 0,
      paddingVertical: 0,
      width: '100%',
      gap:8
    },
    verticalContainer: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap:8
    },
  });

export default styles;
