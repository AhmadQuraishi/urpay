import { I18nManager, StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    cell: {
      borderRadius: theme.border_radius,
      backgroundColor: theme.background_light,
      paddingVertical: theme.page_padding * 0.875,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.page_padding / 2,
      flex: 1,
    },
    content: {
      flex: 1,
      gap: theme.page_padding / 4,
    },
    heading: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.page_padding / 2,
    },
    label: {
      flex: 1,
    },
    segments: {
      flexDirection: 'row',
      gap: theme.page_padding / 4,
    },
    segment: {
      flex: 1,
    },
    arrow: {
      marginStart: theme.page_padding / 2,
      transform: [{ rotateY: I18nManager.isRTL ? '180deg' : '0deg' }],
    },
  });

export default styles;
