import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    splitBillItemContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 20,
    },
    splitBillItemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    splitBillItemCurrency: {
      position: 'absolute',
      right: 5,
      top: 5,
      zIndex: 5,
    },

    limitInfo_tb_container: {
      flexDirection: 'column',
      marginTop: 30,
    },
    limitInfo_tb_row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 1,
      paddingVertical: 10,
    },
    addIconContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 20,
    },
    addIcon: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 40,
      height: 40,
      borderRadius: 40 / 2,
      backgroundColor: AppStylesV2.primary,
    },
  });

export default style;
