import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    sheet: {
      backgroundColor: AppStylesV2.background_default,
      flex: 1,
    },
    footerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: AppStylesV2.page_padding,
      paddingBottom: 30,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    optionContainer: {
      padding: AppStylesV2.page_padding,
    },
    primaryButton: {
      flex: 1,
    },
    secondaryButton: {
      flex: 1,
    },
    selectedOption: {
      backgroundColor: AppStylesV2.button_secondary,
      padding: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
    },
    headerContainer: {
      gap: 4,
      marginBottom: AppStylesV2.page_padding,
    },
  });

export default styles;
