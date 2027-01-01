const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      columnGap: 8,
      marginTop: 8,
    },
    tabWrapper: {
      flex: 1,
      height: 40,
      borderRadius: 100,
      backgroundColor: AppStylesV2.skeleton_primary,
      alignItems: 'center',
      justifyContent: 'center',
      width: 109,
    },
    selectedTabWrapper: {
      backgroundColor: AppStylesV2.skeleton_secondary,
    },
    cellContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingStart: 10,
      paddingEnd: 14,
    },
    circle: {
      width: 24,
      height: 24,
      marginEnd: 6,
    },
    label: {
      width: 58,
      height: 8,
    },
  });

export default styles;
