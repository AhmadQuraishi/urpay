import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    hintContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 0,
    },
    hintText: {
      marginLeft: 4,
      flexShrink: 1,
    },
    error: AppStylesV2.content_negative,
    success: AppStylesV2.content_positive,
    default: AppStylesV2.content_paragraph,
  });

export default styles;
