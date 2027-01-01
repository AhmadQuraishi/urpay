import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.header_icon_background,
      borderRadius: AppStylesV2.border_radius_16,
      justifyContent: 'space-between',
      flexDirection: 'row',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 10,
    },
    verticalContainer: {
        gap: 12, 
        justifyContent:'space-between'
    },
    textContainer: {
        gap:8
      },

    buttonStyle: {
        width: '60%'
    },
  });

export default styles;
