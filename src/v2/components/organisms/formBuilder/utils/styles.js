import {StyleSheet} from 'react-native';

const styles  = (AppStylesV2) => StyleSheet.create({
    dateRangeContainer: {
      flexDirection: 'row',
      gap: 12,
    },
    dateRangeHorizontal: {
      flexDirection: 'row',
      gap: 16,
      width: '100%',
      alignItems: 'flex-start', // Align items to the top
    },
    dateRangeVertical: {
      flexDirection: 'column',
      gap: 20,
      width: '100%',
    },
    dateFieldContainer: {
      flex: 1,
    },
    dateFieldHorizontal: {
      flex: 1,
      minWidth: 0, // Prevents flex items from overflowing
      maxWidth: '50%', // Ensures equal width distribution
    },
    dateFieldVertical: {
      flex: undefined,
      width: '100%',
    },
  });
  export default styles;