const {StyleSheet} = require('react-native');
import {lightShadow} from 'src/v2/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingTop: 40,
      paddingBottom: 10,
    },
    containerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    noSpace: {
      paddingTop: 0,
      paddingBottom: 0,
      marginVertical: 0,
      marginTop: 0,
      marginBottom: 0,
      paddingHorizontal: 10,
    },
    tabsWrapper: {
      alignItems: 'flex-start',
    },
    tabsContainerStyles: {
      paddingStart: AppStylesV2.page_padding,
      paddingTop: 16,
      paddingBottom: 8,
    },
    tabStyle: {
      paddingVertical: 0,
      paddingHorizontal: 14,
      marginRight: 8,
      ...lightShadow(),
    },
    tabContent: {
      paddingTop: 0,
    },
    pageHorizontalSpace: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    centerAll: {
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 32,
    },
    iconStyles: {
      marginEnd: 3,
    },
    listStyles: {
      paddingTop: 0,
    },
    m16: {
      paddingTop: 0,
      margin: 0,
      marginTop: 10,
    },
    carouselWrapper: {
      marginBottom: 24,
    },
  });

export default styles;
