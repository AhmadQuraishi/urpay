import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      flex: 1,
      gap: 32,
      paddingTop:32
    },
    loaderContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      top: 0,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_dark_30,
      zIndex: 1000,
     height:"100%",
     width:"100%",
    },
  });

