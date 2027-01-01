import { I18nManager, StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      gap: 24,
      marginTop:24
    },
    section: {
      gap: 8,
    },
    chartImageWrapper: {
      marginHorizontal: -AppStylesV2.page_padding,
   
    },
    chartImage: {
      width: '100%',
      aspectRatio: 701 / 338,
      borderRadius: 16,
    },
    chartYearsRow: {
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
    },
    statsCard: {
      gap: 24,
      paddingVertical:24
    },
    statRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    holdingsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
    },
    holdingCard: {
      width: '47%',
      gap: 8,
    },
    companiesRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginTop:8
    },
    companyLogo: {
      marginLeft: -15,
    },
    companyLogoImage: {
      width: 28,
      height: 28,
    },
    companiesCountBadge: {
      alignSelf: 'center',
    },
    sheetIcon: {
      width: 80,
      height: 80,
      borderRadius: 40,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      marginBottom: AppStylesV2.page_padding,
    },
    sheetTitle: {
      marginBottom: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    sheetDescription: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    sheetFooter: {
      flexDirection: 'row',
      gap: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
      marginTop: AppStylesV2.page_padding * 2,
    },
    sheetButton: {
      flex: 1,
    },
  });

export default styles;
