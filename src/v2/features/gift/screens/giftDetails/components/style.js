const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    voucherContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingVertical: 6,
      paddingHorizontal: 12,
      marginRight: 12,
      borderRadius: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    cardDetailsCell: {
      gap: 0,
      paddingHorizontal: 0,
    },
  });

export default styles;
