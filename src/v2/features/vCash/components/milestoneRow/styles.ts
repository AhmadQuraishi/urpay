import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: theme.page_padding * 0.75,
    },
    milestone: {
      flex: 1,
      alignItems: 'center',
      gap: theme.page_padding * 0.375,
    },
    state: {
      width: 28,
      height: 28,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.border_radius_50,
    },
    completed: {
      backgroundColor: theme.primary_50,
    },
    current: {
      backgroundColor: theme.background_action,
    },
    upcoming: {
      backgroundColor: theme.background_default,
    },
  });

export default styles;
