import {I18nManager, StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    searchContainer: {
      backgroundColor: AppStylesV2.background_dark,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 50,
      paddingHorizontal: AppStylesV2.page_padding,
      elevation: 5,
      borderWidth: 0.25,
      borderColor: AppStylesV2.border_default,
      borderRadius: 10,
      marginHorizontal: 15,
      marginTop: 20,
    },
    searchInput: {
      flex: 1,
      height: '100%',
      textAlign: I18nManager.isRTL ? 'right' : 'left',
      paddingLeft: AppStylesV2.page_padding - 12,
      margin: 10,
    },
    itemContainer: {
      paddingVertical: 10,
      marginHorizontal: 20,
      borderBottomWidth: 0.25,
      borderBottomColor: AppStylesV2.border_default,
    },
    searchCancelIcon: {
      position: 'absolute',
      right: 10,
    },
  });

export default style;
