import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      aspectRatio: 0.87,
      height: 285,
      backgroundColor: 'transparent',
      //borderRadius: AppStylesV2.border_radius,
      ...AppStylesV2.shadow(),
    },
    fullWidthImg: {
      width: '100%',
      height: 175,
      borderBottomRightRadius: 0,
      borderBottomLeftRadius: 0,
    },
    squircleView: {
      width: '100%',
      height: '100%',
      overflow: 'hidden',
    },
  });

export default styles;
