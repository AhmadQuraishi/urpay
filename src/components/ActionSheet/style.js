import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    menuContainer: {
      position: 'absolute',
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 5,
      shadowcolor: AppStylesV2.content_heading,
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.5,
      shadowRadius: 5,
      elevation: 1,
      zIndex: 5,
    },
    closeOverlay: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      zIndex: 1,
    },
    menuText: {
      color: AppStylesV2.content_heading,
      paddingLeft: 10,
      paddingRight: 20,
    },
  });

export default style;
