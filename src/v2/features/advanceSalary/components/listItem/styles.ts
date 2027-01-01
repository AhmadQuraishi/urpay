import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    card: {
      paddingVertical: 24,
      gap: appStylesV2.page_padding,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      flex: 1,
      columnGap: 12,
    },
    leftCol: {
      flexGrow: 1,
    },
    spacer5: {
      height: 5,
    },
    badge: {
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 24,
      minWidth: 64,
      alignItems: 'center',
      justifyContent: 'center',
    },
    actionRow: {
      flexDirection: 'row',
      // columnGap isn't officially supported in RN StyleSheet but kept for parity
      columnGap: appStylesV2.page_padding,
    },
    flex1: {
      flex: 1,
    },
    iconContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8,
    },
    disclaimerText: {
      flex: 1,
      lineHeight: 16,
    },
  });

export default styles;
