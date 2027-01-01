import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    isDark: AppStylesV2.isDark,
    screen: {
      backgroundColor: 'transparent',
      paddingVertical: 0,
      paddingHorizontal: 0,
    },
    transparent: {
      backgroundColor: 'transparent',
    },
    backgroundImage: {
      top: -1,
      bottom: -1,
      right: -1,
      left: -1,
      position: 'absolute',
    },

    contents: { gap: 24 },

    chatCountColor: AppStylesV2.secondary_yellow,
  });

export default styles;
