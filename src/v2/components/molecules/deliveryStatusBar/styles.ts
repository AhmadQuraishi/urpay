import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const SIZE = 24;

const styles = (_appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    wrapper: {
      height: SIZE,
      width: '100%',
      overflow: 'hidden',
      marginTop: 12,
    },
    heading: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
    },
    header: {
      flex: 1,
      gap: 3,
    },
    dateRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    status: {
      flexShrink: 1,
      paddingVertical: 6,
      paddingHorizontal: 8,
      borderRadius: 16,
    },
    bar: {
      marginVertical: (SIZE - 8) / 2,
    },
    circles: {
      position: 'absolute',
      flexDirection: 'row',
      width: '100%',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  });

export default styles;
