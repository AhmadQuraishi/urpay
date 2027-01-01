import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    skeletonContainer: {
      padding: 3,
    },
    skeletonShape: {
      borderRadius: 16,
      overflow: 'hidden',
      backgroundColor: appStylesV2.skeleton_primary,
    },
  });

export default styles;
