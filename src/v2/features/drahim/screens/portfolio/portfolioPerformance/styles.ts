import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      gap: 16,
      marginTop: 8,
    },
    investmentCard: {
      gap: 16,
    },
    investmentTop: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    },
    investmentInfo: {
      gap: 4,
    },
    actionsRow: {
      flexDirection: 'row',
      gap: 8,
    },
    actionButton: {
      flex: 1,
    },
    balanceRow: {
      flexDirection: 'row',
      gap: 8,
    },
    balanceCard: {
      flex: 1,
      gap: 4,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
    balanceCardAmount: {
      alignSelf: 'flex-start',
    },
    allocationCard: {
      gap: 16,
    },
    allocationHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    holdingRow: {
      gap: 8,
    },
    holdingHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
    },
    holdingInfo: {
      flex: 1,
      gap: 2,
    },
    holdingStatsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    assetValueRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    holdingDivider: {
      height: 1,
      backgroundColor: AppStylesV2.border_default,
    },
    statusCard: {
      gap: 16,
    },
    skeletonInvestmentCard: {
      height: 140,
    },
    skeletonBalanceCard: {
      height: 70,
    },
    skeletonHoldingRow: {
      height: 90,
    },
  });

export default styles;
