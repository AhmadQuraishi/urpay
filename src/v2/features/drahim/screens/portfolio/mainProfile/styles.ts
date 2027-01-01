import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    backButton: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      minWidth: 32,
      minHeight: 32,
    },
    emptyState: {
      paddingHorizontal: 16,
      paddingTop: 24,
      paddingBottom: 24,
      marginTop: 0,
      gap: 8,
    },
    card: {
      gap: 12,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingEnd: 20,
    },
    nameRowTitle: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    trend: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
    },
    trendIconDown: {
      transform: [{ rotateZ: '180deg' }],
    },
    nameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  });

export default styles;
