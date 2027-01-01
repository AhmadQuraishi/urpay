import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    // Bottom sheet container
    bottomSheet: {},

    // Footer container
    footerContainer: {
      flexDirection: 'row',
      gap: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
      marginTop: AppStylesV2.page_padding * 2,
    },

    // Button styles
    cancelButton: {
      flex: 1,
    },

    confirmButton: {
      flex: 1,
    },

    // Icon container
    iconContainer: {
      width: 80,
      height: 80,
      borderRadius: 40,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      marginBottom: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.primary_50,
    },

    // Title text
    title: {
      alignSelf: 'center',
      textAlign: 'center',
      marginBottom: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
    },

    // Description text
    description: {
      alignSelf: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
    },
  });

export default styles;
