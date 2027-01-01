import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    tabStyle: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 100,
      minWidth: 90,
      marginRight: 10,
      paddingHorizontal: 16,
      paddingVertical: 12,
      flexDirection: 'row',
    },
    activeTabMultipleOption: {
      backgroundColor: AppStylesV2.primary,
    },
    notActiveTabMultipleOption: {
      backgroundColor: AppStylesV2.background_light,
      ...AppStylesV2.shadow(-1),
    },
    activeItemTextMultipleOption: {
      color: AppStylesV2.content_inverted,
    },
    notActiveItemTextMultipleOption: {
      color: AppStylesV2.content_tabBar,
    },
  });

export default style;
