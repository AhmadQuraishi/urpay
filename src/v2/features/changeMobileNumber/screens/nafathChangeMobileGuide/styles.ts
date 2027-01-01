import {StyleSheet} from 'react-native';

export const style = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      marginTop: AppStylesV2.field_top_padding,
    },
    iconContainer: {
      alignItems: 'center',
      marginBottom: AppStylesV2.page_padding,
    },
    titleContainer: {
      marginBottom: AppStylesV2.page_padding,
    },
    messageContainer: {
      marginBottom: AppStylesV2.page_padding * 1.5,
    },
    stepsWrapper: {
      marginTop: AppStylesV2.page_padding,
    },
  });
