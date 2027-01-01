import {I18nManager, StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    searchContainer: {
      backgroundColor: AppStylesV2.background_light,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 50,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    searchIcons: {
      position: 'absolute',
      marginHorizontal: AppStylesV2.page_padding,
    },
    searchInput: {
      flex: 1,
      height: '140%',
      textAlign: I18nManager.isRTL ? 'right' : 'left',
      paddingLeft: AppStylesV2.page_padding + 9,
    },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
    },
    item_name: {
      flex: 1,
      flexDirection: 'column',
      marginLeft: 10,
      paddingRight: 20,
    },
    item_nameCircle: {
      overflow: 'hidden',
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_negative,
      borderRadius: 20,
    },
    item_nameCircle_pattern: {
      position: 'absolute',
      opacity: 0.5,
      transform: [{rotate: '90deg'}],
    },
    item_leftIconsContainer: {
      marginLeft: 'auto',
      flexDirection: 'row-reverse',
      alignItems: 'center',
    },
  });

export default style;
