import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({

    isDark : AppStylesV2.isDark,
    backgroundImage: {
      top: -1,
      bottom: -1,
      right: -1,
      left: -1,
      position: 'absolute',
    },

    // Main container with blue gradient background
    container: {
      flexGrow: 1,
      justifyContent: 'center',
    },

    cardContainer: {
      flex: 1,
      justifyContent: 'center',
    },

    contentContainer: {},

    // White card container - centered on screen
    successCard: {
      zIndex: 1, // Ensure card appears above video
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding ,
      paddingTop: AppStylesV2.page_padding * 3,
      paddingBottom: AppStylesV2.page_padding * 1.5,
      justifyContent:'flex-start'
    },

    // Icon container for thumbs up
    iconContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: AppStylesV2.page_padding * 2,
    },

    // Compact (gated) variants: tighten vertical spacing for dense receipts.
    iconContainerCompact: {
      marginBottom: AppStylesV2.page_padding * 3,
    },

    // Tight (gated) variant: the SuccessAnimation Lottie carries large internal
    // whitespace below the checkmark, so a negative margin pulls the title up to
    // match the title->message gap.
    iconContainerTight: {
      marginBottom: -AppStylesV2.page_padding,
    },

    // Thumbs up icon styling
    thumbsUpIcon: {
      // Icon styling for thumbs up
    },
    buttonContainer: {
      flexDirection: 'row',
      gap: AppStylesV2.page_padding / 2,
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: AppStylesV2.page_padding,
    },
    buttonsStyle: {
      flex: 1,
    },
    // Title text styling - "You're All Set!" in dark color
    title: {
      textAlign: 'center',
      marginBottom: AppStylesV2.page_padding,
    },

    titleCompact: {
      marginBottom: AppStylesV2.page_padding / 2,
    },

    // Message text styling - "Enjoy urpay and feel the difference" in gray
    message: {
      color: AppStylesV2.gray_600,
      textAlign: 'center',
      marginBottom: AppStylesV2.page_padding * 2,
    },

    // Button container
    button: {},

    dividerContainer: {},


    footerStyle :{paddingBottom: 0},
    mask:{
      color:AppStylesV2.background_light
    },
    // Compact (fitContent) mode: vertically center the sized card and pad content.
    fitOuter: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    fitWrapper: {
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding * 1.5,
    },
    fitWrapperCompact: {
      paddingVertical: AppStylesV2.page_padding,
    },
    // Tight (gated) variants: reduce card padding but keep a comfortable gap
    // between the message and the ticket divider.
    messageTight: {
      marginBottom: AppStylesV2.page_padding * 2,
    },
    fitWrapperTight: {
      paddingVertical: AppStylesV2.page_padding,
    },
  });

export default styles;
