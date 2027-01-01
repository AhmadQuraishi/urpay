import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    cardStyle: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    mainContainer: {
      flexDirection: 'row',
    },
    textContainer: {
      flexDirection: 'row',
      paddingVertical: AppStylesV2.page_padding,
      alignItems: 'center',
      justifyContent: 'space-between',

      borderColor: AppStylesV2.border_default,
      marginLeft: 8,
      flex: 1,
    },
    iconContainer: {
      paddingVertical: AppStylesV2.page_padding,
      alignItems: 'center',
      borderBottomWidth: 1,
      borderColor: 'transparent',
    },
    checkboxContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 8,
    },
    borderBottom: {
      borderBottomWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
  });

export default style;
