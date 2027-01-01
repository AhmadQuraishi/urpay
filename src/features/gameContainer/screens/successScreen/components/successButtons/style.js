import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    buttonContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      gap: AppStylesV2.page_padding,
      justifyContent: 'flex-end',
    },
  });

export default styles;
