import {I18nManager, StyleSheet} from 'react-native';
import {lightShadow} from 'src/v2/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      ...lightShadow(),
      height: 64,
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
      fontSize: 14,
      fontFamily: I18nManager.isRTL === true ? 'SF Arabic' : 'SF Pro',
      color: AppStylesV2.content_paragraph,
      minWidth: '75%',
    },
    sortButton: {
      position: 'absolute',
      right: 18,
    },
    filterOn: {
      position: 'absolute',
      width: 16,
      height: 16,
      borderWidth: 3,
      borderColor: AppStylesV2.background_default,
      backgroundColor: AppStylesV2.button_primary,
      borderRadius: 100,
      right: -8,
      bottom: -6,
    },
  });
export default styles;
