import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    childrenContainer: {
      flex: 1,
      padding: 16,
    },
    transparentBg: {
      backgroundColor: 'transparent',
    },
    textContainer: {alignItems: 'center', marginTop: 8, marginBottom: AppStylesV2.page_padding, gap: 4},
    textColor : AppStylesV2.content_paragraph,
    screenStyle: {padding: 0}
  });
export default styles;
