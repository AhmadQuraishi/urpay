import {Platform, StyleSheet, I18nManager} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    darkCircleView: {
      backgroundColor: AppStylesV2.background_light_10,
      alignSelf: 'flex-end',
      borderTopRightRadius: 12,
      borderBottomRightRadius: 12,
      borderTopLeftRadius: 100,
      borderBottomLeftRadius: 100,
      width: '85%',
      height: '100%',
      position: 'absolute',
      top: 0,
      right: 0,
    },
    cardTopSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 8,
      alignItems: 'flex-start',
    },
    mainContainer: {
      paddingHorizontal: 8,
      paddingVertical: AppStylesV2.page_padding,
      justifyContent: 'flex-end',
      flex: 1,
    },
    blurredStyle: {
      width: '100%',
      paddingVertical: 8,
      justifyContent: 'space-between',
      paddingHorizontal: 12,
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
    },
    imgStyle: {
      top: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
    },
    squircleView: {
      width: '100%',
      height: '100%',
      overflow: 'hidden',
    },
    squircleView2: {
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      position: 'absolute',
      top: 0,
    },
    blurredView: Platform.select({
      ios: {
        opacity: 0.5,
      },
    }),
  });

export default style;
