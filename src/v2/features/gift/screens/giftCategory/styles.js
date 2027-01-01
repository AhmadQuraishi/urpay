import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      gap: 24,
    },
    themeCard: {
      overflow: 'hidden',
      paddingHorizontal: 0,
      paddingVertical: 0,
      width: '100%',
      height: '100%',
      borderRadius: AppStylesV2.border_radius_24,
    },

    themeImage: {
      width: '100%',
      height: '100%',
    },
    border_action: AppStylesV2.border_action,
  });

export default styles;
