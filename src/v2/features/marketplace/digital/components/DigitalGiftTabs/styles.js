const {StyleSheet} = require('react-native');
import {lightShadow} from 'src/v2/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      marginTop: 21,
    },
    pagePadding: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    tabsWrapper: {
      alignItems: 'flex-start',
    },
    tabsContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: 16,
    },
    fullWidth: {
      backgroundColor: 'transparent',
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: 14,
    },
    tabStyle: {
      paddingVertical: 0,
      minWidth: 0,
      ...lightShadow(),
    },
    emptyView: {
      minHeight: 300,
    },
  });

export default styles;
