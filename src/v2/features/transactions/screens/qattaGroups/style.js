import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    screen: {
      backgroundColor: AppStylesV2.background_default,
    },
    footer: {
      backgroundColor: AppStylesV2.background_default,
      paddingTop: 8,
    },
    content_heading: AppStylesV2.content_heading,
    content_paragraph: AppStylesV2.content_paragraph,
  });

export default styles;

