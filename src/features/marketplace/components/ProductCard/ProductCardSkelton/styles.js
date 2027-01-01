const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.skeleton_secondary,
      padding: 10,
      borderRadius: 12,
    },
    content: {
      flex: 1,
    },
    image: {
      width: '100%',
      height: 92,
      borderRadius: AppStylesV2.border_radius,
    },
    label: {
      height: 10,
      width: 98,
      marginTop: 8,
    },
    smallLabel: {
      height: 10,
      width: 45,
      marginTop: 4,
    },
    containerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 5,
      marginTop: 18,
    },
    circle: {
      width: 28,
      height: 28,
      borderRadius: 28,
    },
  });

export default styles;
