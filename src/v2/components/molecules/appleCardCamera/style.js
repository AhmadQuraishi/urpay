import { StyleSheet } from "react-native";

const styles = (AppStylesV2) =>
  StyleSheet.create({
    camera: {
        width: '100%',
        height: 240,
        borderRadius: AppStylesV2.border_radius,
        overflow: 'hidden',
    },
    boarderColor: AppStylesV2.light,
    content :{ width: '100%', height: '100%' }
  });

export default styles;