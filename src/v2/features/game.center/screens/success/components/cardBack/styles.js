import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    rewardCard: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%',
      gap: 12,
    },
    border_secondary: AppStylesV2.border_secondary,
    content_inverted: AppStylesV2.content_inverted,
  });

export default styles;
