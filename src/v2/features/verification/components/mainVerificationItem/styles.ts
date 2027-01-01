import {StyleSheet} from 'react-native';

export const style = (AppStylesV2: any) =>
  StyleSheet.create({
    headerSection: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: AppStylesV2.page_padding,
    },
    iconContainer: {
      width: 56,
      height: 56,
      borderRadius: 28,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: AppStylesV2.page_padding,
    },
    icon: {
      width: 48,
      height: 48,
    },
    headerContent: {
      flex: 1,
      gap: 4,
    },
  });
