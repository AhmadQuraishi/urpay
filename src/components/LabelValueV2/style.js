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
      marginVertical: 5,
      width: '100%',
    },
    textValueColumn: {
      flexShrink: 1,
    },
    textValue: {
      flexShrink: 1,
      textAlign: 'right',
      width: '47%',
    },
    mainContainer: {
      flexDirection: 'column',
    },
    reverse: {
      flexDirection: 'row-reverse',
    },
    amountMainContainer: {
      flexDirection: I18nManager.isRTL === false ? 'row' : 'row-reverse',
    },
    amount: {
      color: AppStylesV2.content_heading,
      // marginRight: 5,
    },
  });

export default style;
