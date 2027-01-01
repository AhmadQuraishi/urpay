import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      gap: 24,
      paddingBottom: appStylesV2.page_padding,
    },
    message: {
      gap: 16,
    },
    messageInput: {
      gap: 8,
    },
  });

export default styles;
