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
    datePickersRow: {
      flexDirection: 'row',
      gap: 24,
    },
    datePickerWrapper: {
      flex: 1,
    },
    button: {
      flex: 1,
    },
    labelStyle: {
      gap: 4,
    },
    content_heading: AppStylesV2.content_heading,
    content_paragraph: AppStylesV2.content_paragraph,
  });

export default style;
