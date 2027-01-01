import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    // Modal container styles
    container: {
      flex: 1,
      justifyContent: 'flex-end',
    },

    // Modal styles
    modal: {
      backgroundColor: AppStylesV2.background_light,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      ...AppStylesV2.shadow(),
    },

    // Drag handle styles
    dragHandle: {
      width: '100%',
      alignItems: 'center',
      paddingVertical: 16,
    },

    dragHandleBar: {
      height: 5,
      width: 40,
      borderRadius: 2.5,
      backgroundColor: AppStylesV2?.content_paragraph,
    },
    headerContainerWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerContainer: {
      marginTop: 4,
      marginBottom: 20,
    },
    titleContainer: {},

    // Content container styles
    contentContainer: {
      paddingHorizontal: 16,
      paddingTop: 10,
      paddingBottom: 48,
    },

    contentContainerWithPadding: {
      paddingTop: 20,
      paddingBottom: 80,
    },

    // Footer wrapper for height measurement
    footerWrapper: {
      width: '100%',
      paddingHorizontal: 16,
      paddingVertical: 16,
      paddingBottom: 24,
      backgroundColor: 'transparent',
    },
    // Icon button container styles
    iconButtonContainer: {
      alignItems: 'flex-start',
      paddingLeft: 5,
    },

    // Close button icon fill color
    closeButtonIconFill: AppStylesV2.background_dark,

    // Modal style for the Modalize component
    modalStyle: {
      backgroundColor: AppStylesV2.background_light,
      borderTopLeftRadius: 32,
      borderTopRightRadius: 32,
      justifyContent: 'space-between',
    },

    // Overlay style
    overlayStyle: {
      backgroundColor: AppStylesV2.background_dark_50, // overlay color is #19264D52 on figma we need to add this
    },
    closeButtonAbsolute: {
      height: 40,
      padding: 0,
      backgroundColor: 'transparent',
    },
  });

export default styles;
