import {StyleSheet, I18nManager} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    summaryItemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 8,
    },
    summaryItemColumn: {
      flexDirection: 'column',
    },
    line: {
      justifyContent: 'center',
      alignItems: 'center',
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 1,
      marginVertical: 10,
      width: '100%',
    },
    textValue: {
      flexShrink: 1,
      textAlign: 'right',
      width: '47%',
    },
  });

export default style;
