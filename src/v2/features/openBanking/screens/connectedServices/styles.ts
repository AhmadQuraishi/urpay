import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    headerSection: {
      marginBottom: 16,
      gap: 8,
    },
    subtitle: {
      marginTop: 12,
      marginBottom: 10,
    },
    filterButtonWrapper: {
      position: 'relative',
    },
    filterButton: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      minWidth: 32,
      minHeight: 32,
    },
    filterDot: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: AppStylesV2.content_negative,
    },
  });

export default styles;
