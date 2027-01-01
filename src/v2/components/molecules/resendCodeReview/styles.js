import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      gap: 4,
    },
    resendContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
      marginBottom: AppStylesV2.page_padding,
    },
    button: AppStylesV2.primary,
    color: AppStylesV2.content_paragraph,
  });
export default styles;
