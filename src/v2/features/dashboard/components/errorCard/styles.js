import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      alignContent: 'center',

      gap: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding,
      marginHorizontal: AppStylesV2.page_padding,
    },

    reload: {flexDirection: 'row', gap: 4},
  });

export default styles;
