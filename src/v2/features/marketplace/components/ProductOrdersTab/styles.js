const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    content: {},
    pageHorizontalSpace: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    containerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    mt16: {
      paddingTop: 16,
    },
    cardsSlider: {
      paddingStart: AppStylesV2.page_padding,
      paddingBottom: 12,
    },
    card: {
      marginEnd: 8,
    },
    hidden: {
      display: 'none',
    },
    giftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderRadius: 16,
      backgroundColor: AppStylesV2.primary_50,
      paddingEnd: 26,
      paddingStart: 18,
      paddingVertical: 14,
      marginTop: 24,
    },
    mt5: {
      marginTop: 5,
    },
    mt12: {
      marginTop: 12,
    },
    alignStart: {
      alignSelf: 'flex-start',
    },
  });

export default styles;
