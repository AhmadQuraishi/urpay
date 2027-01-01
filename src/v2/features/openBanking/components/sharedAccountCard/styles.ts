import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    panelContainer: {
      gap: 12,
    },
    accountCard: {
      backgroundColor: AppStylesV2.button_tertiary,
      borderRadius: AppStylesV2.border_radius_12,
    },
  });

export default styles;
