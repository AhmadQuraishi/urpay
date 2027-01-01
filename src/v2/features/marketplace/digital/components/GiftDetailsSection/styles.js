import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      marginHorizontal: AppStylesV2.page_padding,
    },
    summaryItemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 4,
    },
    summaryItemColumn: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    summaryItemLabelValueColumn: {
      flexDirection: 'column',
      flex: 1,
    },
    line: {
      justifyContent: 'center',
      alignItems: 'center',
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 1,
      marginBottom: 5,
      width: '100%',
    },
    textValueColumn: {
      flexShrink: 1,
    },
    textValue: {
      flexShrink: 1,
      textAlign: 'right',
    },
    mainContainer: {
      flexDirection: 'column',
    },
    reverse: {
      flexDirection: 'row-reverse',
    },
    title: {
      marginTop: 24,
      marginBottom: 16,
    },
  });
export default styles;
