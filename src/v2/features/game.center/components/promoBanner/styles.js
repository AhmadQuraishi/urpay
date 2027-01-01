import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    banner: {
      borderRadius: 20,
      overflow: 'hidden',
      backgroundColor: AppStylesV2.content_action,
      minHeight: 120,
      flexDirection: 'row',
      alignItems: 'center',
    },
    textContainer: {
      flex: 1,
      gap: 10,
      marginHorizontal:16
    },
    background_light: AppStylesV2.background_light,
    content_inverted: AppStylesV2.content_inverted,
  });

export default styles;
