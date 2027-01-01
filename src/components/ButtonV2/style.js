import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: AppStylesV2.border_radius,
    },
    fullWidth: {
      width: '100%',
    },
    mainContent: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    primaryContainer: {
      borderColor: AppStylesV2.button_primary,
      borderWidth: 0,
      backgroundColor: AppStylesV2.button_primary,
    },
    secondaryContainer: {
      borderColor: AppStylesV2.border_action,
      borderWidth: 0,
      backgroundColor: AppStylesV2.button_secondary,
    },
    transparentContainer: {
      borderColor: 'transparent',
      borderWidth: 1,
      backgroundColor: 'transparent',
    },
    tertiary: {
      borderColor: AppStylesV2.button_primary,
      borderWidth: 1,
      backgroundColor: 'transparent',
    },
    disabled: {
      backgroundColor: AppStylesV2.button_disabled,
    },
    disabledOpacity: {
      opacity: 0.85,
    },
    smallBtn: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      paddingVertical: 10,
      paddingHorizontal: 8,
      height: 38,
      width: 'auto',
    },
    // cancelContainerSmall: {
    //   borderWidth: 0,
    // },
    // cancelContainer: {
    //   borderColor: AppStylesV2.content_negative,
    //   borderWidth: 0,
    //   backgroundColor: AppStylesV2.content_negative,
    // }
  });
export default style;
