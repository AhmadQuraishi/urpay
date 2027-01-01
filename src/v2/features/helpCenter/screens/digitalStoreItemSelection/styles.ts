import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    list: {
      backgroundColor: 'transparent',
      paddingTop: 0,
    },
    listContainer: {
      paddingHorizontal: 2,
    },
  });

export default styles;
