import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    header: {
      alignItems: 'center',
      minHeight: '20%',
      paddingTop: 20,
      paddingBottom: 40,
      backgroundColor: 'transparent',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomColor: AppStylesV2.border_default,
    },
    column1: {
      flex: 1,
      color: AppStylesV2.content_body,
    },
    column2: {
      flex: 1,
      color: AppStylesV2.content_paragraph,
      textAlign: 'right',
    },
    card: {
      borderRadius: 0,
    },
  });

export default style;
