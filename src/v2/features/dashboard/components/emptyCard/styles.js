import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    card: {
      paddingLeft: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding / 2,
      marginHorizontal: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      backgroundColor: AppStylesV2.button_tertiary,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },

    container: {
      alignItems: 'flex-start',
      justifyContent: 'center',
      gap: 16,
    },

    textContainer: {gap: 4, width: 154},

    button: {width: 65},

    iconContainer: {
      position: 'relative',
    },
  });

export default styles;
