import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 12,
      alignItems: 'center',
      flexGrow:1
    },
    buttonStyle: {
      paddingHorizontal: AppStylesV2.page_padding + 2,
      paddingVertical: AppStylesV2.page_padding - 6,
      gap: 6,
      height: 40,
    },
    content_action: AppStylesV2.content_action,
  });

export default styles;
