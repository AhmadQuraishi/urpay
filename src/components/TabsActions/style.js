import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    actionsContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      paddingHorizontal: 15,
      alignItems: 'center',
      alignSelf: 'center',
      minWidth: 100,
      marginHorizontal: AppStylesV2.page_padding,
      borderRadius: 60 / 2,
      borderColor: AppStylesV2.border_default,
      borderWidth: 1,
      height: 60,
      backgroundColor: 'transparent',
    },

    actionContainer: {
      marginHorizontal: 10,
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export default style;
