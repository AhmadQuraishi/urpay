import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    listStyle: {
      backgroundColor: AppStylesV2.background_default,
    },
    emptyCircle: {
      height: 120,
      width: 120,
      borderRadius: 60,
      backgroundColor: AppStylesV2.background_dark_10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 80,
    },
    emptyText: {
      marginBottom: 10,
    },

    content_paragraph: AppStylesV2.content_paragraph,
    content_heading: AppStylesV2.content_heading,
    header_action_icon_fill: AppStylesV2.header_action_icon_fill,
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.border_default,
    },
    headerSpacer: {
      width: 22,
      height: 22,
    },
    headerText: {
      flex: 1,
      marginHorizontal: 16,
    },
    headerCloseButton: {
      backgroundColor: AppStylesV2.header_icon_background,
      borderRadius: 17,
      width: 34,
      height: 34,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      paddingHorizontal: 0,
      paddingVertical: 0,
    },
    headerCloseButtonContent: {
      backgroundColor: AppStylesV2.header_icon_background,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
    },
  });

export default styles;
