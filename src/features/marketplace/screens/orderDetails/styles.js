import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    line: {
      borderBottomColor: AppStylesV2.content_paragraph,
      opacity: 0.1,
      marginTop: 12,
      marginBottom: 4,
      borderBottomWidth: 1,
      width: '100%',
    },
    list: {
      backgroundColor: 'transparent',
      paddingTop: 0,
    },
    listContainer: {paddingHorizontal: 2},
    unavailableItemsPopupContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: 24,
    },
    popupBackButton: {marginBottom: 8},
    existingCartPopupContainer: {padding: 20},
    existingCartText: {
      paddingTop: 16,
      paddingBottom: 32,
      color: AppStylesV2.content_paragraph,
      fontSize: 16,
      fontWeight: 400,
      lineHeight: 19,
    },
    continueShoppingButton: {marginBottom: 8},
    orderStatusContainer: {flexDirection: 'row'},
    dot: {
      width: 3,
      height: 3,
      borderRadius: 3,
      marginHorizontal: 8,
      marginTop: 7,
      backgroundColor: AppStylesV2.content_heading,
    },
    namesContainer: {flexDirection: 'row'},
    separatorBtweenPhysicalAndDigitalList: {
      backgroundColor: AppStylesV2.border_default,
      height: 1,
      marginBottom: 26,
    },
    reorderAllButton: {
      width: '100%',
      alignSelf: 'center',
    },
    orderDetailsContainer: {
      marginBottom: 18,
    },
  });
