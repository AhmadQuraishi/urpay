import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    centerWithBottomSpace: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    inputFieldFontStyle: {
      width: '90%',
      left: 5,
      alignItems: 'flex-end',
    },
  });
export default style;
