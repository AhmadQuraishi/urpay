import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
    },
    content: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    questionsContainer: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 16,
      paddingHorizontal: 12,
      paddingVertical: 21,
    },
  });
