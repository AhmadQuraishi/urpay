import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: 0,
      zIndex: 5,
    },
    item: {
      width: 5,
      height: 5,
      marginRight: 5,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 10 / 2,
    },
  });

export default style;
