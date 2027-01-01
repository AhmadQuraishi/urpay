import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 15,
      paddingBottom: 0,
    },
    image: {
      height: 42,
      width: 24,
      resizeMode: 'contain',
    },
    textView: {
      flex: 1,
      justifyContent: 'center',
      height:40
    },
    text: {
      marginStart: 18,
      fontSize: 14,
    },
    subtext: {
      marginStart: 18,
      fontSize: 12,
      color: AppStylesV2.dusty_Gray,
    },
  });

export default styles;
