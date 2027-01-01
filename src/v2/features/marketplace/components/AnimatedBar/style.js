import { StyleSheet, I18nManager } from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.button_secondary,
      height: 63,
      borderRadius: 16,
      flexDirection: 'row',
      paddingVertical: 12,
      paddingHorizontal: 8,
      justifyContent: 'space-between',
      alignItems: 'center',
      alignContent: 'center'
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    leadingIconContainer: {
      flex: 0.1,
      // justifyContent: 'flex-start',
      // paddingEnd: 11,
    },
    trailingIconContainer: {
      flex: 0.1,
      // alignItems: 'flex-end',
    },
    staticTextStyle: {
      color: AppStylesV2?.content_inverted,
    },
    dynamicTextStyle: {
      color: AppStylesV2.content_secondary,
    },
    textContainer: {
      flexDirection: 'row',
      width: '90%',
    },
    iconStyle: {},
    animatedTxtContainer: {
      position: 'absolute',
      width: '100%',
    },
  });

export default style;
