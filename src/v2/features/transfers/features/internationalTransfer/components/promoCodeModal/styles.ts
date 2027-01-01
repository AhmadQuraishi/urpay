import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (appStyles: typeof AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 24,
      paddingBottom: 32,
    },
    header: {
      marginBottom: 24,
    },
    title: {
      marginBottom: 8,
    },
    subtitle: {
      marginBottom: 8,
    },
    listContainer: {
      gap: 12,
    },
    promoCodeCard: {
      backgroundColor: appStyles.background_light,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    promoCodeCardContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    promoCodeIconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: appStyles.background_dark_10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    promoCodeInfo: {
      flex: 1,
      gap: 4,
    },
    validUntilText: {
      marginTop: 4,
    },
    usageLimitText: {
      marginTop: 4,
    },
    applyButtonContainer: {
      marginLeft: 'auto',
    },
    emptyStateContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 48,
      gap: 16,
    },
    emptyStateTitle: {
      marginTop: 16,
    },
    emptyStateDescription: {
      textAlign: 'center',
      paddingHorizontal: 32,
    },
    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 48,
    },
  });
