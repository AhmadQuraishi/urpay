import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    sectionHeader: {
      paddingVertical: 16,
    },

    itemContainer: {},
    headerContainer: {
      alignContent: 'center',
      padding: AppStylesV2.page_padding,
    },
    searchFilterContainer: {
      alignContent: 'center',
    },
    itemSeparator: {},
    sectionSeparator: {},

    filterBarContainer: {},
    bannerStyle: {
      marginHorizontal: AppStylesV2.page_padding,
    },
    actionIconStyle: {
      height: 20,
      width: 20,
    },
    cardTop: {
      borderTopLeftRadius: AppStylesV2.border_radius_16,
      borderTopRightRadius: AppStylesV2.border_radius_16,
      overflow: 'hidden',
    },
    cardBottom: {
      borderBottomLeftRadius: AppStylesV2.border_radius_16,
      borderBottomRightRadius: AppStylesV2.border_radius_16,
    },
    sectionSpacingTop: {
      marginTop: AppStylesV2.page_padding,
    },
    sectionSpacingBottom: {
      marginBottom: AppStylesV2.page_padding * 1.5,
    },

    content_action: AppStylesV2.content_action,
    content_positive: AppStylesV2.content_positive,
    content_negative: AppStylesV2.content_negative,
    content_paragraph: AppStylesV2.content_paragraph,
    iconColor: AppStylesV2.content_inverted,
    actionButtonContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: AppStylesV2.page_padding,
      paddingBottom: AppStylesV2.page_padding * 2,
    },
  });

export default styles;
