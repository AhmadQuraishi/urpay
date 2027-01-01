import {StyleSheet} from 'react-native';

const width = 60;
const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignContent: 'center',
      alignItems: 'center',
      width: width,
      marginVertical: 5,
      marginHorizontal: 5,
    },
    circleView: {
      width: width,
      height: width,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_light,
      borderRadius: width / 2,
    },
    label: {
      marginVertical: 5,
    },
  });

export default style;
