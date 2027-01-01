import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    // Card Style
    container: {
      marginTop: AppStylesV2.page_padding,
      marginBottom: AppStylesV2.page_padding / 2,
      gap: 4,
    },
    textColor: AppStylesV2.content_heading,
    buttonContainer: {
      gap: 8,
      flexDirection: 'row',
      flex: 1,
    },
    button: {
      flex: 1,
    },

    // Cell Style

    cellContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      flex: 1,
    },
    startSection: {flexDirection: 'row', gap: 8, alignItems: 'center'},
    amountColor: AppStylesV2.content_action_light,

  });

export default styles;
