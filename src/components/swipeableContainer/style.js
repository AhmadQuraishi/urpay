import {StyleSheet, Platform} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    main: {
      backgroundColor: AppStylesV2.primary,
      paddingHorizontal: AppStylesV2.page_padding,
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
    },
    swipeRight: {
      borderTopRightRadius: 20,
      borderBottomRightRadius: 20,
    },
    swipeLeft: {
      borderTopRightRadius: 20,
      borderBottomRightRadius: 20,
      paddingLeft: '8%',
    },
    swipeRightClick: {
      alignItems: 'center',
    },
    remove: {
      marginTop: 2,
    },
  });

export default styles;
