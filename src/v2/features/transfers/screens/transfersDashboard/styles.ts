import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: IAppStylesV2) =>
  StyleSheet.create({
    sectionHeader: {
      // paddingVertical: 12,
    },
    cellViewStyle: {
      flex: 1,
      borderRadius: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
    },
    headerContainer: {
      gap: AppStylesV2.page_padding,
    },
    quickActionsRow: {
      flexDirection: 'row',
      gap: AppStylesV2.page_padding,
      // marginBottom: AppStylesV2.page_padding,
    },
    sectionHeaderColor: AppStylesV2.neutrals_500,
    sectionListStyle: {
      // marginTop: AppStylesV2.page_padding,
      paddingBottom: AppStylesV2.page_padding * 2,
    },
    loaderOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: AppStylesV2.background_dark_30,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999,
    },
  });

export default styles;
