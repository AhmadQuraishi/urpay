import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      marginBottom: 16,
      paddingVertical: 0,
      paddingHorizontal: 10,
      height: 120,
    },
    contentContainer: {
      flexDirection: 'row',
      flex: 1,
      alignItems: 'center',
    },
    image: {
      height: '100%',
      width: 100,
      borderTopLeftRadius: 16,
      borderBottomLeftRadius: 16,
    },
    rightContentContainer: {flex: 1, marginLeft: 8, paddingVertical: 11},
    nameRowContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingBottom: 10,
      flex: 1,
    },
    nameContainer: {
      flex: 1,
      marginRight: 8,
      alignItems: 'flex-start',
      // borderWidth: 1,
    },
    voucherContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingVertical: 6,
      paddingHorizontal: 12,
      marginRight: 12,
      borderRadius: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    voucherContainerEmpty: {
      flex: 1,
      minHeight: 43,
    },
    voucherTextContainer: {
      flex: 1,
    },
    copyContainer: {
      backgroundColor: AppStylesV2.header_icon_background,
    },
    reorder: {
      paddingVertical: 6,
      paddingHorizontal: 8,
      borderRadius: 8,
      maxHeight: 30,
    },
    multiSelection: {alignSelf: 'flex-start'},
    multiSelectionIcon: {
      backgroundColor: AppStylesV2.chips_active_background,
    },
    tag: {alignSelf: 'flex-start'},
    alignStart: {
      alignItems: 'flex-start',
    },
    returnRejectedStyle: {
      backgroundColor: AppStylesV2.background_light_negative,
      color: AppStylesV2.content_negative,
    },
    returnSubmitteStyle: {
      backgroundColor: AppStylesV2.background_light_warning,
      color: AppStylesV2.content_warning,
    },
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      height: 395,
    },
    barcodeButton: {width: 43, height: 47, marginLeft: 12},
    rowContainer: {flexDirection: 'row', alignItems: 'center'},
  });
