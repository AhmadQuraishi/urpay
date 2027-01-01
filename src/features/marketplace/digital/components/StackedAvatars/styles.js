import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
    },
    avatarsContainer: {flexDirection: 'row-reverse'},
    avatar: {
      marginRight: -11,
    },
    numberContainer: {
      backgroundColor: AppStylesV2.button_secondary,
      justifyContent: 'center',
      alignItems: 'center',
      width: 34,
      height: 34,
      borderRadius: 17,
      marginLeft: 6,
    },
  });

export default styles;
