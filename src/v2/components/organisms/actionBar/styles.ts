import { StyleSheet } from 'react-native';
import { AppStylesV2 } from 'src/AppV2.style';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    container: {
      gap: AppStylesV2.page_padding,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
    },
    scrollContainer: {
      flexGrow: 1,
    },
  });
