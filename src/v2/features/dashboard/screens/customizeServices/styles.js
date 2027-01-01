import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    textContainer: {
      marginHorizontal: AppStylesV2.page_padding,
      marginVertical: AppStylesV2.page_padding,
    },
    wrapper: {
      paddingTop: 100,
      width: '100%',
      height: '100%',
      justifyContent: 'center',
    },
    item: {
      width: 100,
      height: 100,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },

    container: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius_24,
    },
  });

export default styles;
