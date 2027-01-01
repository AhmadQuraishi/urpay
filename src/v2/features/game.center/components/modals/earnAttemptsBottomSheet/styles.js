import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      gap: 16,
      alignItems: 'center',
      paddingHorizontal:16
    },
   
    iconCircle: {
    backgroundColor:AppStylesV2.content_tertiary,
    height:80,
    width:80,
    },
    title: {
      textAlign: 'center',
    },
    description: {
      textAlign: 'center',
    },
    content_action: AppStylesV2.content_action,
    content_inverted: AppStylesV2.content_inverted,
    content_heading: AppStylesV2.content_heading,
    content_paragraph: AppStylesV2.content_paragraph,
    background_action: AppStylesV2.background_action,
    content_tertiary: AppStylesV2.content_tertiary,
  });

export default styles;
