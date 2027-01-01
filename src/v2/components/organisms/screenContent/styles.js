import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    screen: {
      flex: 1,
    },
    children: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: -1,
    },

    header: {
      backgroundColor: AppStylesV2.background_default,
    },

    search: {
      marginHorizontal: AppStylesV2.page_padding,
    },
    filter: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    footer: {
      backgroundColor: AppStylesV2.background_default,
    },

    descriptionContainer: {
      gap: AppStylesV2.page_padding / 3,
    },

    lottie: {
      width: 25,
      height: 72,
      // backgroundColor: 'green',
    },
    lottieContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 0,
      maxHeight: 400,
      zIndex: 111,
      flex: 1,
      overflow: 'hidden',
      // backgroundColor: 'blue',
      padding: 0,
    },

    lottieInnerContainer: {
      flex: 1,
      alignContent: 'center',
      justifyContent: 'center',
      alignItems: 'center',

      // backgroundColor: 'red',
    },
  });

export default styles;
