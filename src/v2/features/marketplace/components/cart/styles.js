import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    listStyles: {
      backgroundColor: 'transparent',
      paddingTop: 0,
      borderRadius: 0,
    },
    unavailableItemsContainer: {
      paddingTop: 16,
    },
    paddingSides: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    listContainerStyle: {
      paddingHorizontal: 0,
      paddingBottom: 134,
    },
    pb30: {
      paddingBottom: 30,
    },
    fill: {
      flex: 1,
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
    footerStyle: {
      backgroundColor: AppStylesV2.background_light,
      borderTopEndRadius: 16,
      borderTopStartRadius: 16,
    },
  });
export default styles;
