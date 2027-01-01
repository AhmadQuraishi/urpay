import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      gap: theme.page_padding * 1.5,
    },
    subtitle: {
      maxWidth: '60%',
    },
    heroContainer: {
      position: 'absolute',
      top: -theme.page_padding / 2,
      end: -theme.page_padding * 1.5,
      zIndex: -1,
    },
    balance: {
      alignItems: 'center',
      gap: theme.page_padding / 4,
      padding: theme.page_padding,
      borderRadius: theme.border_radius,
      backgroundColor: theme.background_light,
    },
    note: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.page_padding / 4,
      marginTop: theme.page_padding / 8,
    },
    noteText: {
      flexShrink: 1,
    },
    summary: {
      gap: theme.page_padding * 0.75,
    },
    rules: {
      borderWidth: 1,
      borderColor: theme.border_default,
      borderRadius: theme.border_radius,
    },
    progress: {
      gap: theme.page_padding / 2,
    },
    progressTitle: {
      marginBottom: theme.page_padding / 8,
    },
  });

export default styles;
