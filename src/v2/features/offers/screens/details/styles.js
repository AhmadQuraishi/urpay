import { StyleSheet, Dimensions } from 'react-native';

export default (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
    },
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    headerLeft: {
      flex: 1,
      paddingEnd: AppStylesV2.page_padding,
      gap: 4,
    },
    merchantLogo: {
      width: 54,
      height: 54,
      borderRadius: 27,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      backgroundColor: AppStylesV2.background_light,
    },
    content: {
      paddingTop: 0,
    },
    actionButtonsContainer: {
      flexDirection: 'row',
      gap: 16,
      marginBottom: 24,
    },
    sectionCard: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 12,
      padding: AppStylesV2.page_padding,
      marginBottom: 16,
      gap: 16,
    },
    indicatorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 24,
    },
    bottomActions: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 24,
      paddingBottom: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_default,
    },
    headerRightContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    shareButton: {
      padding: 0,
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerMerchantLogo: {
      width: 54,
      height: 54,
      borderRadius: 27,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      backgroundColor: AppStylesV2.background_light,
    },
  });

