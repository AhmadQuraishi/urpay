import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainerWithChildren: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      backgroundColor: 'transparent',
      paddingLeft: AppStylesV2.page_padding,
      paddingRight: AppStylesV2.page_padding,
    },
    mainContainerNoChildren: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 8,
      alignItems: 'center',
      backgroundColor: 'transparent',
      paddingLeft: AppStylesV2.page_padding,
      paddingRight: AppStylesV2.page_padding,
    },
    headerText: {
      textAlign: 'center',
    },
    IconContainer: {
      padding: 10,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    qty: {
      backgroundColor: AppStylesV2.button_primary,
      height: 20,
      width: 20,
      borderRadius: 25 / 2,
      right: -4,
      justifyContent: 'center',
      alignItems: 'center',
      bottom: -4,
      borderWidth: 2,
      borderColor: AppStylesV2.border_action,
      position: 'absolute',
    },
    rightIconContainer: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'flex-end',
    },
    leftIconContainer: {
      flex: 1,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },
    stickyHeader: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
    },
    dot: {
      height: 12,
      width: 12,
      borderRadius: 6,
      borderWidth: 2,
      borderColor: AppStylesV2.background_default,
      backgroundColor: AppStylesV2.secondary_yellow, // must be changed
      position: 'absolute',
      bottom: 0,
      right: 0,
    },
  });

export default style;
