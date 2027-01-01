import {StyleSheet} from 'react-native';

const tabStyle = (AppStylesV2) =>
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
      ...AppStylesV2.shadow(),
    },
    tabStyleBig: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 300,
      minWidth: 90,
      marginRight: 10,
      paddingHorizontal: 40,
      paddingVertical: 30,
      flexDirection: 'row',
    },
    activeTabMultipleOption: {
      backgroundColor: AppStylesV2.chips_active_background,
    },
    notActiveTabMultipleOption: {
      backgroundColor: AppStylesV2.chips_inactive_background,
      ...AppStylesV2.shadow(-1),
    },
    activeItemTextMultipleOption: {
      color: AppStylesV2.chips_active_content,
    },
    notActiveItemTextMultipleOption: {
      color: AppStylesV2.chips_inactive_content,
    },
  });

export default tabStyle;
