import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      gap: 24,
      flex: 1,
      padding: 16,
    },
    inputsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
    },

    button: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    inputWrapper: {
      flex: 1,
    },
    content_heading: AppStylesV2.content_heading,
    content_paragraph: AppStylesV2.content_paragraph,
  });

export default style;
