import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: 2,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: AppStylesV2.border_radius_50 ?? 999,
    },
  });

export default styles;
