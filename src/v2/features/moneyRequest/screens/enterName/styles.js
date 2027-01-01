import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 32,
      paddingHorizontal: 16,
    },
    title: {
      marginBottom: 8,
      lineHeight: 29,
    },
    description: {
      marginBottom: 24,
      lineHeight: 16.7,
    },
    contentHeading: AppStylesV2.content_heading,
    contentParagraph: AppStylesV2.content_paragraph,
  });

export default styles;
