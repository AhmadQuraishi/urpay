import {I18nManager, StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    searchContainer: {
      marginTop: 20,
    },
    searchIcons: {
      position: 'absolute',
      marginHorizontal: AppStylesV2.page_padding,
    },
    searchInput: {
      flex: 1,
      height: '100%',
      textAlign: I18nManager.isRTL ? 'right' : 'left',
      paddingLeft: AppStylesV2.page_padding + 10,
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
