import {StyleSheet} from 'react-native';

const styles = AppStylesV2 =>
  StyleSheet.create({
    bannerImage: {
      width: '100%',
      height: 105,
      borderRadius: 15,
      overflow: 'hidden',
    },
    content_paragraph: AppStylesV2.content_paragraph,
    content_action: AppStylesV2.content_action,
  });

export default styles;
