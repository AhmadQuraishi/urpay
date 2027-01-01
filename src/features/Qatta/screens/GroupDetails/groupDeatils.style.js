import { StyleSheet } from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
    },
    switcherTabs: {
      marginHorizontal: 16,
    },
    action: {
      margin: AppStylesV2.page_padding,
    },
  });
