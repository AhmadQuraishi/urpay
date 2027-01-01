import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: AppStylesV2.background_dark_30,
      zIndex: 1000,
    },
  });
