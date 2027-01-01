import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    toolTipContainer: {
      position: 'absolute',
      right: 8,
      zIndex: 1,
    },
    toolTipArrow: {
      height: 0,
      width: 0,
      marginEnd: 20,
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 10,
      alignSelf: 'flex-end',
      backgroundColor: 'transparent',
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      borderBottomColor: AppStylesV2.primary,
    },
    toolTipBox: {
      padding: 10,
      backgroundColor: AppStylesV2.primary,
      opacity: 1,
      borderRadius: 8,
      justifyContent: 'center',
      alignContent: 'center',
    },
  });

export default styles;
