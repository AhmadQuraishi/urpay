const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 10,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      columnGap: 8,
    },
    tabWrapper: {
      flex: 1,
      height: 38,
      borderRadius: 100,
      backgroundColor: AppStylesV2.skeleton_primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    selectedTabWrapper: {
      backgroundColor: AppStylesV2.skeleton_secondary,
    },
    background: {
      width: 108,
      height: 38,
      borderWidth: 1,
      backgroundColor: AppStylesV2.background_negative,
    },
    cellContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    circle: {
      width: 16,
      height: 16,
      marginEnd: 3,
    },
    label: {
      width: 61,
      height: 8,
    },
  });

export default styles;
