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
    card: {
      marginEnd: 12,
    },
    pb100: {
      paddingBottom: 100,
    },
    ph36: {
      paddingHorizontal: 36,
    },
  });

export default styles;
