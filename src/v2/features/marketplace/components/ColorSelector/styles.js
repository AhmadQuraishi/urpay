import { StyleSheet } from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: { flex: 1, backgroundColor: 'transparent' },
    titleStyle: {
      lineHeight: 14.4,
      marginBottom: 8,
      fontWeight: '500',
      color: AppStylesV2.neutrals_500,
    },
  });
