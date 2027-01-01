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
      ...AppStylesV2.shadow(),
    },
    card: {
      alignSelf: 'stretch',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      marginHorizontal: 32,
      // width: width - 64,
    },
    cardTitleText: {lineHeight: 15, marginBottom: 8},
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
  });

export const balanceListingStyles = StyleSheet.create({
  carouselItem: {
    alignSelf: 'stretch',
    alignItems: 'center',
  },
});

export default styles;
