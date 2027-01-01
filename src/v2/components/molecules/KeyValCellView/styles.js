import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {},
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    keyContainer: {maxWidth: '50%'},
    spaceBetween: {width: '5%'},
    valueContainer: {
      flexDirection: 'row',
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: 2,
    },
    trailing: {
      //  backgroundColor: 'red',
    },
    trailingIcon: {
      fill: AppStylesV2.content_paragraph,
      width: 16,
      height: 16,
    },
    buttonStyle: {paddingVertical: 0, paddingHorizontal: 0},
    colors: {
      title: AppStylesV2.content_paragraph,
      amount: AppStylesV2.content_paragraph,
      action: AppStylesV2.content_action,
    },
  });

export default styles;
