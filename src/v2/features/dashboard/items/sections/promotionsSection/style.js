import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      paddingHorizontal: 0,
      width: '100%',
    },

    clickableView: {
      width: '100%',
      borderRadius: AppStylesV2.border_radius,
      overflow: 'hidden',
    },

    fastImageStyle: {
      position: 'absolute',
      width: '100%',
      left: 0,
      top: 0,
    },

    textContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 10,
      paddingHorizontal: 90,
    },

    firstText: {
      textAlign: 'center',
      marginBottom: 10,
      lineHeight: 25,
      color: AppStylesV2.content_inverted,
    },
    secondText: {
      textAlign: 'center',
      lineHeight: 22,
      color: AppStylesV2.content_inverted,
    },
  });

export default styles;
