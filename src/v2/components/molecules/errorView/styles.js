import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      paddingVertical: 24,
      paddingHorizontal: 24,
      gap: 32,
      top: 24,
    },
    icon: {
      color: AppStylesV2.content_paragraph,
      alignSelf: 'center',
    },
    vText: {
      alignSelf: 'center',
      gap: 8,
    },
    link: {alignSelf: 'center'},
  });

export default styles;
