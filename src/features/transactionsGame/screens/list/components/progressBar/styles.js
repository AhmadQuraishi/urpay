import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      flex: 1,
      alignItems: 'center',
    },
    barContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    barBackground: {
      flex: 1,
      flexDirection: 'row',
      width: '100%',
      height: 5,
      backgroundColor: AppStylesV2.background_light_10,
    },
    topContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    barProgress: {
      backgroundColor: AppStylesV2.content_inverted,
    },
    leftRadius: {
      borderBottomLeftRadius: 100,
      borderTopLeftRadius: 100,
    },
    rightRadius: {
      borderTopRightRadius: 100,
      borderBottomRightRadius: 100,
    },
    circle: {
      width: 13,
      height: 13,
      borderRadius: 13,
      justifyContent: 'center',
      alignItems: 'center',
    },
    barItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
    },
  });

export default style;
