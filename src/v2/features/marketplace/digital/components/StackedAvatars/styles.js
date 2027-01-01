import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
    },
    avatarsContainer: {flexDirection: 'row-reverse'},
    avatar: {
      // marginRight: -11,
      height: 35,
      width: 35,
      borderRadius: 6,
    },
    numberContainer: {
      backgroundColor: AppStylesV2.button_secondary,
      justifyContent: 'center',
      alignItems: 'center',
      width: 35,
      height: 35,
      borderRadius: 6,
      marginLeft: 6,
      tintColor: 'transparent',
    },
  });

export default styles;
