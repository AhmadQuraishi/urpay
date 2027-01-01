import {StyleSheet, I18nManager, Platform} from 'react-native';

const borderRadius = 15;
const bubbleSize = 20;
const _style = (AppStylesV2) =>
  StyleSheet.create({
    topSectionMainContainer: {
      flexDirection: 'column',

      padding: AppStylesV2.page_padding,
      paddingTop: Platform.OS === 'android' ? 20 : 40,
      overflow: 'hidden',
    },
    topSectionIconRow: {
      backgroundColor: 'transparent',
      flexDirection: 'row',
    },
    topSectionButt: {
      height: 35,
      borderColor: AppStylesV2.background_light_30,
      maxWidth: 120,
      marginRight: 5,
    },
    topSectionComponentPressIcon: {
      marginBottom: -20,
      alignSelf: 'center',
      backgroundColor: AppStylesV2.background_light,
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      shadowOffset: {width: 1, height: 1},
      shadowOpacity: 0.2,
      shadowColor: AppStylesV2.content_heading,
      elevation: 5,
    },

    headers: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },

    marketPlaceContainer: {
      backgroundColor: AppStylesV2.background_light,
      paddingTop: AppStylesV2.page_padding + 10,
      paddingBottom: AppStylesV2.page_padding,
      paddingHorizontal: 0,
      borderRadius: 0,
      marginBottom: 10,
    },
    marketPlaceInsideContainer: {},
    marketPlaceItem: {
      width: 90,
      paddingHorizontal: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    marketPlaceItemBorder: {
      height: 40,
      width: 1,
      backgroundColor: AppStylesV2.background_default,
    },

    spaceBetweenContainers: {
      marginBottom: 10,
    },
    userName: {
      textAlign: 'left',
      color: AppStylesV2.content_inverted,
      paddingLeft: AppStylesV2.page_padding,
      marginBottom: 10,
    },
    lineSeparator: {
      width: '100%',
      height: 0.5,
      backgroundColor: AppStylesV2.background_light_20,
    },
    lastContainer: {
      height: '100%',
      backgroundColor: AppStylesV2.background_default,
      borderTopLeftRadius: borderRadius,
      borderTopRightRadius: borderRadius,
      marginTop: -20,
      paddingTop: 20,
      paddingBottom: 50,
    },
    cardContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
    },
    pagePadding: {
      paddingLeft: AppStylesV2.page_padding,
      paddingRight: AppStylesV2.page_padding,
    },

    cameraDragIcon: {
      position: 'absolute',
      transform: [{rotateZ: I18nManager.isRTL ? '180deg' : '0'}],
      right: -55,
      top: 200,
      zIndex: 10,
    },

    notificationAlert: {
      marginTop: 10,
      paddingHorizontal: 10,
    },
    notificationAlertButtons: {
      width: '35%',
      height: 40,
      marginTop: 20,
      marginRight: 10,
    },
    textButton: {
      width: '100%',
      height: 40,
      marginTop: 20,
      marginRight: 10,
      backgroundColor: 'transparent',
      textAlign: 'left',
      color: AppStylesV2.content_inverted,
    },
    dangerColor: {
      borderColor: AppStylesV2.content_negative,
      color: AppStylesV2.content_negative,
    },
    transparentColor: {
      borderColor: 'transparent',
      color: AppStylesV2.secondary_yellow,
    },
    bubbleContainer: {
      position: 'absolute',
      top: 0,
      right: -5,
      minWidth: bubbleSize,
      minHeight: bubbleSize,
      borderRadius: bubbleSize / 2,
      backgroundColor: AppStylesV2.content_negative,
      alignItems: 'center',
      justifyContent: 'center',
    },
    bubbleValue: {
      color: AppStylesV2.content_inverted,
    },
    itemsContainer: {
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },

    searchHeaderContainer: {
      flexDirection: 'row',
      height: 50,
      backgroundColor: AppStylesV2.primary,
      paddingHorizontal: AppStylesV2.page_padding,
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
  });

export default _style;
