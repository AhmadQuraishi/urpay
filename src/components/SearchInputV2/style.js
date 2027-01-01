import {I18nManager, StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      zIndex: 2,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      ...AppStylesV2.shadow(),
      height: 62,
      backgroundColor: AppStylesV2.input_default,
    },
    withBorder: {
      borderColor: AppStylesV2.border_default,
      borderWidth: 1,
    },
    searchInput: {
      textAlign: I18nManager.isRTL ? 'right' : 'left',
      paddingLeft: AppStylesV2.page_padding - 10,
      flex: 1,
      marginEnd: 18,
      color: AppStylesV2.content_body,
    },
  });

export default style;
