import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: AppStylesV2.background_light,
      padding: 16,
      borderRadius: 16,
      alignItems: 'center',
      marginHorizontal: AppStylesV2.page_padding,
    },
    text: {marginHorizontal: 4, flex: 1},
    button: {width: 100, height: 40},
  });
