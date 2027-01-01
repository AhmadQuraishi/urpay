import { StyleSheet } from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: 52,
    },
    quantityButtons: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      width: 80,
      borderRadius: 100,
      backgroundColor: AppStylesV2.background_light,
      ...AppStylesV2.shadow(),
    },
    flexRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    skeletonCircle: {
      width: 34,
      height: 34,
      borderRadius: 100,
    },
    divider: {
      marginVertical: 20,
      borderWidth: 0.5,
      opacity: 0.2,
    },
  });
export default styles;
