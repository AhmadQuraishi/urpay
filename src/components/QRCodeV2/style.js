import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoContainer: {
      height: 36,
      width: 36,
      position: 'absolute',
      zIndex: 10,
      backgroundColor: AppStylesV2.background_light,
      padding: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logo: {
      height: 24,
      width: 19,
      alignSelf: 'center',
    },
  });
