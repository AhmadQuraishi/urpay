import {Util} from 'urpay/utils/index';

const {StyleSheet} = require('react-native');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    header: {
      marginBottom: 2,
      marginTop: Util.Functions.IsIOS() ? 0 : 16,
    },
    headerTextStyle: {
      letterSpacing: -0.48,
    },
    listStyle: {
      paddingTop: 0,
      backgroundColor: 'transparent',
    },
    container: {
      // paddingBottom: AppStylesV2.tabs_height + 60,
      backgroundColor: AppStylesV2.primary_50,
    },
    topSection: {
      backgroundColor: AppStylesV2.background_action,
      paddingBottom: 22,
    },
    mh4: {
      marginHorizontal: 8,
    },
    searchBarHolder: {
      paddingTop: 22,
      marginBottom: 24,
      // paddingHorizontal: AppStylesV2.page_padding,
    },
    searchBar: {
      height: 48,
    },
    pageHorizontalSpace: {
      paddingHorizontal: AppStylesV2.page_padding,
      // backgroundColor: AppStylesV2.primary,
    },
    promotionsCarouselWrapper: {
      marginTop: 22,
      marginBottom: 25,
      backgroundColor: AppStylesV2.background_action,
    },
    bannerStyle: {
      borderRadius: 16,
    },
    content: {
      // marginTop: -22,
      backgroundColor: '#DFF0FF',
      // paddingBottom: AppStylesV2.tabs_height + 40,
      // paddingTop: 16,
    },
    switcherTabs: {
      marginBottom: 24,
    },
    itemContainerStyle: {
      borderRadius: 12,
    },
    qtyViewStyles: {
      bottom: undefined,
      top: -4,
      right: -6,
      borderColor: AppStylesV2.background_action,
    },
    overlayStyle: {backgroundColor: AppStylesV2.bg_color_20},
    sliderContent: {
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      backgroundColor: AppStylesV2.background_default,
    },
    popupContainer: {
      padding: 16,
      justifyContent: 'space-between',
    },
    popupTitle: {
      marginBottom: 12,
    },
    popupSubTitle: {
      marginBottom: 24,
    },
    locationContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    headerAvatar: {
      width: 34,
      height: 34,
    },
    locationText: {
      maxWidth: 48,
    },
    headerLeftContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    qty: {
      backgroundColor: AppStylesV2.button_primary,
      height: 20,
      width: 20,
      borderRadius: 25 / 2,
      right: -5,
      top: 0,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: AppStylesV2.border_action,
      position: 'absolute',
      zIndex: 1000000000,
    },
    qtyTextColor: {color: 'white'},
    contentContainerStyle: {
      paddingTop: 0,
    },
    rowWrapperStyle: {
      columnGap: 12,
      paddingBottom: 12,
    },
  });

export default styles;
