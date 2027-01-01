import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      gap: AppStylesV2.page_padding,
      paddingTop: AppStylesV2.page_padding * 4,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    textContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    text: {
      flexShrink: 1,
      paddingHorizontal: 8,
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
    },
  });

export default styles;
