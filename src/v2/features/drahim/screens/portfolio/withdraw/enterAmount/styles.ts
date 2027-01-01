import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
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
    transferCard: {
      gap: 16,
    },
    disclaimerWrapper: {
      paddingHorizontal: AppStylesV2.page_padding,
      marginBottom: 12,
    },
    balanceLabelContainer: {
      flexDirection: 'row',
      gap: 4,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 16,
    },
    balanceLabelTextColor: AppStylesV2.content_paragraph,
  });

export default styles;
