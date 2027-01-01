import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      width: 170,
      height: 113,
      borderRadius: 12,
      flexDirection: 'column',
      paddingTop: 10,
      backgroundColor: AppStylesV2.skeleton_secondary,
    },
    firstItem: {
      paddingEnd: 22,
      marginEnd: 14,
      alignItems: 'flex-end',
    },
    lastItem: {
      paddingStart: 22,
      marginStart: 14,
      alignItems: 'flex-start',
    },
    flexRowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      marginTop: 24,
      marginBottom: 12,
    },
    largeImagePlaceholder: {
      width: 225,
      height: 150,
      tintColor: AppStylesV2.skeleton_secondary,
    },
    overlappingPlaceholders: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      paddingTop: 20,
      paddingHorizontal: 16,
    },
  });
export default styles;
