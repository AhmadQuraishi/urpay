import { Platform, StyleSheet } from 'react-native';
import { REVERSED_STYLES } from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    contentStyle: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: AppStylesV2.page_padding,
      flex: 1,
    },
    disableBottomPadding: {
      paddingVertical: 0,
      paddingTop: AppStylesV2.page_padding,
    },
    disableHorizontalPadding: { paddingHorizontal: 0 },
    header: {
      // backgroundColor: AppStylesV2.background_default,
    },

    searchContainer: { overflow: 'hidden' },

    search: {
      marginHorizontal: AppStylesV2.page_padding,
    },
    filtersContainer: {
      gap: 16,
    },

    filterContainer: {
      overflow: 'hidden',
    },
    filter: {
      marginVertical: 0,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    searchFilter: {
      overflow: 'hidden',
      marginHorizontal: AppStylesV2.page_padding,
    },
    footer: {
      backgroundColor: AppStylesV2.background_default,
      zIndex: 100,
    },
    transparentBackground: {
      backgroundColor: 'transparent',
    },
    transparentFooter: {
      backgroundColor: 'transparent',
    },

    descriptionContainer: {
      gap: AppStylesV2.page_padding / 3,
    },
    onlayout: {
      // overflow: 'hidden',
      gap: AppStylesV2.page_padding,
    },
    keyboardAvoidance: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'flex-start',
      minHeight: 600,
    },
    [REVERSED_STYLES.REVERSED]: {
      flexDirection: 'column-reverse',
      // paddingBottom: AppStylesV2.page_padding, // Syed.Q did the change need to know why and what is the case !!
    },
    loaderOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: AppStylesV2.background_dark_40,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 999999,
    },
  });

export default styles;
