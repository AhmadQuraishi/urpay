import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
    },
    title: {
      alignSelf: 'center',
      paddingBottom: 16,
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
    categories: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 16,
    },
  });
