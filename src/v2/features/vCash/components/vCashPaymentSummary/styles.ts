import { I18nManager, StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    card: {
      paddingHorizontal: theme.page_padding * 1.25,
      gap: theme.page_padding,
      overflow: 'hidden',
    },
    watermark: {
      position: 'absolute',
      end: -6,
      bottom: -30,
      width: 80,
      height: 94,
      opacity: 0.67,
      overflow: 'hidden',
    },
    summary: {
      backgroundColor: theme.background_default,
      borderRadius: theme.border_radius,
      padding: theme.page_padding,
      gap: theme.page_padding,
    },
    progress: {
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.page_padding * 0.375,
      minHeight: 20,
    },
    arrowContainer: {
      width: 20,
      height: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    arrow: {
      transform: [{ rotateY: I18nManager.isRTL ? '180deg' : '0deg' }],
    },
  });

export default styles;
