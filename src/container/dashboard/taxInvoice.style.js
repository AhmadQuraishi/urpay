import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    pdfContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    errorContainer: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 50,
    },
    errorButtonContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    icon: {
      alignSelf: 'center',
    },
    fieldLabel: {
      marginTop: 32,
      marginBottom: 16,
    },
    divider: {
      flexGrow: 1,
    },
    textContainer: {
      marginVertical: 32,
      flexGrow: 1,
      alignItems: 'center',
      paddingHorizontal: 45,
    },
    title: {
      marginBottom: 12,
    },
    button: {
      marginVertical: 8,
    },
    bottomView: {
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export default styles;
