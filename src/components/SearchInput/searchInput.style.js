import {I18nManager, StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    searchContainer: {
      backgroundColor: AppStylesV2.input_default,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 50,
      paddingHorizontal: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      ...AppStylesV2.shadow(),
    },
    withBorder: {
      borderColor: AppStylesV2.border_default,
      borderWidth: 1,
    },
    searchIcons: {},
    searchInput: {
      flex: 1,
      height: '100%',
      textAlign: I18nManager.isRTL ? 'right' : 'left',
      paddingLeft: AppStylesV2.page_padding - 8,
    },
  });

export default style;
