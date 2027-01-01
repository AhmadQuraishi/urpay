import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      width: '100%',
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
    },
    text: {
      textAlign: 'left',
      flex: 1,
      marginHorizontal: 5,
    },
    iconContainer: {
      backgroundColor: AppStylesV2.background_light_10,
      height: 34,
      width: 34,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    lottie: {
      width: 30,
      height: 30,
    },
  });

export default style;
