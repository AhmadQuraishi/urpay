import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    screenStyle: {
      backgroundColor: AppStylesV2.background_action,
      position: 'absolute',
      height: '80%',
      right: 0,
      left: 0,
      justifyContent: 'center',
      alignContent: 'center',
      alignSelf: 'center',
      zIndex: -99,
    },

    container: {
      gap: 24,
      justifyContent: 'center',
      alignItems: 'center',
      margin: AppStylesV2.page_padding,
      padding: AppStylesV2.page_padding * 2,
      backgroundColor: AppStylesV2.background_default,
      borderRadius: AppStylesV2.border_radius_16,
    },

    textContainer: {
      width: '100%',
      gap: 4,
    },
  });

export default styles;
