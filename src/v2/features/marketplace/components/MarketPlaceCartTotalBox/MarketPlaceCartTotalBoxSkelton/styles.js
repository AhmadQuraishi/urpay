import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      borderRadius: 16,
      width: '100%',
      backgroundColor: AppStylesV2.skeleton_secondary,
      paddingTop: 10,
      paddingBottom: 16,
      paddingHorizontal: 16,
    },
  });
export default styles;
