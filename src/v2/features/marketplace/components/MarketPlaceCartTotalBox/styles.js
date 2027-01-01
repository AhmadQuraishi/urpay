import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      marginTop: 24,
    },
    contentContainer: {
      marginTop: 16,
      rowGap: 6,
      ...AppStylesV2.shadow(),
    },
    amount: {
      marginTop: 8,
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 12,
    },
    warningContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    mr4: {
      marginRight: 4,
    },
    warningText: {
      letterSpacing: -0.5,
    },
    totalBox: {
      backgroundColor: AppStylesV2.background_light,
      paddingTop: 10,
      paddingHorizontal: 16,
      borderRadius: 16,
    },
  });
export default styles;
