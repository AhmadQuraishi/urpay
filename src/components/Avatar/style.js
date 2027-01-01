import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    insideContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    secondaryIcon: {
      position: 'absolute',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 20,
      width: 20,
      height: 20,
      borderWidth: 2,
      borderColor: AppStylesV2.border_default,
      overflow: 'hidden',
    },
  });

export default style;
