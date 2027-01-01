import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      overflow: 'hidden',
      backgroundColor: AppStylesV2.new_background_color_28,
      borderRadius: AppStylesV2.border_radius,
      padding: 6,
      marginHorizontal: AppStylesV2.page_padding,
      marginTop: AppStylesV2.page_padding,
    },
    disabledMainContainer: {
      backgroundColor: 'transparent',
      padding: 0,
    },
    spaceH: {
      marginHorizontal: 6,
    },
    itemContainer: {
      minWidth: '43%',
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      width: '90%',
    },
  });
