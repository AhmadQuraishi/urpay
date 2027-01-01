import { Dimensions, StyleSheet } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    bottomSheetContent: {
      flex: 1,
      maxHeight: SCREEN_HEIGHT * 0.7,
    },
    listWrapper: {
      flexGrow: 1,
      flexShrink: 1,
    },
    scrollContentContainer: {
      padding: 16,
      backgroundColor: AppStylesV2.background_default,
      borderRadius: 16,
    },
    networkItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginBottom: 16,
    },
    avatarContainer: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: AppStylesV2.secondary_yellow,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    bottomSheetStyle: {
    },
  });

export default styles;

