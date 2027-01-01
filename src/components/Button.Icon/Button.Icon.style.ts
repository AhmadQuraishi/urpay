import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    buttonStyle: {
      shadowcolor: AppStylesV2.content_heading,
      shadowOffset: {
        width: 0,
        height: 3,
      },
      shadowOpacity: 0.29,
      shadowRadius: 4.65,
      elevation: 3,
      backgroundColor: AppStylesV2.background_light,
      padding: 15,
      borderRadius: 7,
    },
  });

export default style;
