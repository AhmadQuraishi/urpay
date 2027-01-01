import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
      flex: 1,
      paddingBottom: 120,
    },
    buttonContainer: {
      paddingTop: AppStylesV2.page_padding * 3,
      marginHorizontal: AppStylesV2.page_padding,
    },
  });

export default styles;
