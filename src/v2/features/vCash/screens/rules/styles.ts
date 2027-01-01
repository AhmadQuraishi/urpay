import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      gap: theme.page_padding * 1.5,
    },
    illustration: {
      alignItems: 'center',
    },
    card: {
      gap: theme.page_padding * 1.5,
      borderRadius: theme.border_radius_24,
      borderWidth: 1,
      borderColor: theme.border_default,
    },
    rule: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.page_padding * 0.75,
    },
    copy: {
      flex: 1,
      gap: theme.page_padding / 4,
    },
  });

export default styles;
