import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    activeTabStyle: {
      backgroundColor: AppStylesV2.chips_active_background,
    },

    activeTabTextStyles: {
      color: AppStylesV2.chips_active_content,
    },

    tabStyle: {
      backgroundColor: AppStylesV2.chips_inactive_background,
    },
    tabTextStyles: {
      color: AppStylesV2.chips_inactive_content,
    },
  });

export default styles;
