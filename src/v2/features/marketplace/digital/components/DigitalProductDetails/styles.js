import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      justifyContent: 'flex-start',
      overflow: 'hidden',
    },
    flatList: {
      minWidth: '100%',
    },
    scrollViewContainer: {
      marginTop: -70,
      overflow: 'hidden',
      height: '100%',
    },
    contentContainerStyle: {
      paddingTop: 70,
    },
    container: {
      paddingBottom: 40,
    },
    flatListContent: {
      alignSelf: 'flex-start',
      paddingStart: AppStylesV2.page_padding,
      columnGap: 8,
    },
    content: {
      flex: 1,
      paddingTop: 18,
    },
    noPaddingTop: {
      paddingTop: 0,
    },
    footerChildrenContainer: {
      backgroundColor: AppStylesV2.background_light,
      paddingHorizontal: 15,
      paddingTop: 16,
      borderTopEndRadius: 16,
      borderTopStartRadius: 16,
      borderTopColor: AppStylesV2.border_default,
      borderTopWidth: 1,
    },
    reducedOpacity: {
      opacity: 0.5,
    },
    justifySpaceBetween: {
      justifyContent: 'space-between',
    },
    flexRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    quantityAndPrice: {
      paddingTop: 24,
    },
    circleViewStyles: {
      padding: 0,
      backgroundColor: 'transparent',
      borderRadius: 0,
      right: -1,
    },
    circleViewMinusStyles: {
      right: undefined,
      left: -1,
    },
    qtyHolder: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      backgroundColor: AppStylesV2.button_inverted,
    },
    qtyHolderOutOfStock: {
      elevation: 0,
    },
    productImage: {
      flex: 1,
      paddingHorizontal: 0,
      paddingVertical: 0,
    },
    bottomSheetStyle: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
  });

export default styles;
