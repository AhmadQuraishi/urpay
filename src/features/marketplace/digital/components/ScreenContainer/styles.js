import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {flex: 1, backgroundColor: AppStylesV2.background_default},
    header: {
      flexDirection: 'row',
      justifyContent: 'center',
      paddingHorizontal: 12,
      paddingBottom: 2,
      backgroundColor: AppStylesV2.background_default,
    },
    statusBarBG: {
      backgroundColor: AppStylesV2.background_action,
      width: '100%',
      position: 'absolute',
      top: 0,
    },
    darkHeader: {
      backgroundColor: AppStylesV2.background_action,
      paddingBottom: 5,
    },
    headerEdge: {
      flex: 1,
      flexDirection: 'row',
    },
    headerStartEdge: {
      justifyContent: 'flex-start',
    },
    headerEndEdge: {
      justifyContent: 'flex-end',
    },
    headerMiddle: {
      flex: 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    wrapper: {
      flex: 1,
    },
    spaceBetween: {
      justifyContent: 'space-between',
    },
    content: {
      paddingTop: 24,
      flex: 1,
    },
    footer: {
      paddingTop: 4,
      rowGap: 8,
    },
    iconViewStyles: {
      backgroundColor: AppStylesV2.button_tertiary,
    },
    iconViewDarkStyles: {
      backgroundColor: AppStylesV2.background_light_10,
    },
    horizontalPadding: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    badgeHolder: {
      position: 'absolute',
      top: -3,
      right: -3,
      height: 20,
      width: 20,
      borderRadius: 50,
      overflow: 'hidden',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: AppStylesV2.border_default,
    },
    darkBorder: {
      borderColor: AppStylesV2.border_action,
    },
    badge: {
      backgroundColor: AppStylesV2.button_primary,
      height: 20,
      width: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    badgeText: {
      textAlign: 'center',
      alignItems: 'center',
      color: AppStylesV2.content_inverted,
    },
    floatingButton: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: 40,
      position: 'absolute',
      bottom: 0,
      width: '100%',
      rowGap: 8,
    },
    contentFillContainer: {
      flexGrow: 1,
    },
    flexRow: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 8,
    },
    simpleFlexRow: {flexDirection: 'row'},
    fill: {
      flex: 1,
    },
    qtyViewStyles: {
      bottom: undefined,
      top: -4,
      right: -6,
      borderColor: AppStylesV2.background_default,
    },
    qtyViewDarkStyles: {
      bottom: undefined,
      top: -4,
      right: -6,
      borderColor: AppStylesV2.background_action,
    },
    primaryButtonContainer: {
      borderColor: AppStylesV2.button_primary,
      borderWidth: 0,
      backgroundColor: AppStylesV2.button_primary,
      alignItems: 'center',
      justifyContent: 'center',
      height: 56,
      borderRadius: AppStylesV2.border_radius,
    },
    secondaryButtonContainer: {
      borderColor: AppStylesV2.border_action,
      borderWidth: 0,
      backgroundColor: AppStylesV2.button_secondary,
      alignItems: 'center',
      justifyContent: 'center',
      height: 56,
      borderRadius: AppStylesV2.border_radius,
    },
    buttonPrimaryDisabled: {
      backgroundColor: AppStylesV2.button_disabled,
    },
    buttonSecondaryOpacity: {
      opacity: 0.85,
    },
  });
