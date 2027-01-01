import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    providerLogo: {
      marginHorizontal: 16,
      marginBottom: 16,
      marginTop: 16,
    },
    contentContainer: {
      flex: 1,
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    infoTabContent: {
      flex: 1,
    },
    detailsTabContent: {
      flex: 1,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      minHeight: 200,
    },
    termsSheetContent: {
      marginHorizontal: 16,
    },
    termsContainer: {
      marginBottom: 16,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
    },
    offerCard: {
      marginVertical: 24,
    },
    moreDetailsCard: {
      marginBottom: 24,
    },
    sectionTitle: {
      marginBottom: 12,
    },
    termsLink: {
      marginTop: 4,
      textDecorationLine: 'underline',
    },
    detailItem: {
      flexDirection: 'row',
      marginBottom: 20,
      alignItems: 'flex-start',
    },
    detailTextContainer: {
      flex: 1,
      marginLeft: 12,
    },
  });

export default styles;
