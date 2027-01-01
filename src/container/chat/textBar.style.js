import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 3,
      paddingBottom: 5,
    },
    textInput: {
      flex: 1,
      marginRight: 5,
      paddingHorizontal: 0,
      borderRadius: 25,
    },

    button: {
      backgroundColor: AppStylesV2.secondary_yellow,
      height: 50,
      width: 50,
      borderRadius: 35 / 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
export default style;
