import { I18nManager, StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.page_padding / 2,
      minHeight: 40,
      paddingVertical: theme.page_padding / 4,
    },
    serviceLabel: {
      flex: 1,
      minWidth: 0,
    },
    divider: {
      height: 1,
      backgroundColor: theme.border_default,
    },
    progress: {
      width: 46,
    },
    counts: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    count: {
      minWidth: 22,
    },
    arrow: {
      transform: [{ rotateY: I18nManager.isRTL ? '180deg' : '0deg' }],
    },
  });

export default styles;
