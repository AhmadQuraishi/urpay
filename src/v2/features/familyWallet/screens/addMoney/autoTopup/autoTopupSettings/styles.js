import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    screenContentContainer:{
      gap: 24,
      paddingBottom:"50%"
    },
     actionButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
    },
    sheetContent: {
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    sheetIconContainer: {
      width: 80,
      height: 80,
      borderRadius: 999,
      backgroundColor: AppStylesV2.content_tertiary,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
    },
    sheetSpacer: {
      height: 8,
    },
    sheetFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
    },
    sheetButton: {
      flex: 1,
    },
  });

export default styles;