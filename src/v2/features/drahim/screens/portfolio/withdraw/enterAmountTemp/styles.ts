import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      gap: 16,
      marginTop: 8,
    },
    portfolioCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    portfolioRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    portfolioInfo: {
      gap: 2,
    },
    balanceInfo: {
      alignItems: 'flex-end',
      gap: 2,
    },
    amountCard: {
      alignItems: 'center',
      gap: 12,
    },
    transferCard: {
      gap: 16,
    },
  });

export default styles;
