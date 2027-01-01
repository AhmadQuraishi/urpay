import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignSelf: 'stretch',
      paddingBottom: 32,
    },
    headerContainer: {
      marginBottom: 24,
    },
    balanceContainer: {
      alignSelf: 'stretch',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_light,
      padding: 16,
      borderRadius: 16,
    },
    chartContainer: {
      marginBottom: 16,
    },
    balanceBox: {
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'flex-end',
    },
    balanceBreakupContainer: {
      alignSelf: 'stretch',
    },
    carouselItem: {
      alignSelf: 'stretch',
      alignItems: 'center',
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 100,
    },
    headerSectionTitle: {
      marginTop: 32,
      marginBottom: 24,
      marginHorizontal: 16,
    },
    creditCardsHeader: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 32,
    },
    cardContainer: {
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
    },
    loadingIndicatorContainer: {
      alignSelf: 'stretch',
      paddingTop: 100,
    },
  });

export default styles;
