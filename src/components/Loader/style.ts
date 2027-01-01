import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    showLoaderContainerBack: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      zIndex: 1,
      opacity: 0.3,
    },
    showLoaderContainerFront: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      zIndex: 2,
    },
    mainContainer: {
      position: 'absolute',
      justifyContent: 'center',
      alignItems: 'center',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: AppStylesV2.background_dark_30,
      zIndex: 9999,
    },
    insideContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 70,
      height: 70,
      borderRadius: 5,
      backgroundColor: AppStylesV2.background_light,
    },
  });

export default style;
