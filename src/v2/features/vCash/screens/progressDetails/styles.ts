import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      gap: theme.page_padding,
    },
    balance: {
      gap: theme.page_padding / 2,
    },
    attempt: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: theme.page_padding / 2,
    },
    attemptText: {
      flex: 1,
    },
    milestones: {
      gap: theme.page_padding * 1.5,
    },
    hint: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.page_padding / 2,
      marginHorizontal: theme.page_padding / 4,
      marginTop: theme.page_padding / 2,
      padding: theme.page_padding,
      paddingRight: theme.page_padding * 2.5,
      borderRadius: theme.border_radius,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.border_positive,
      backgroundColor: theme.background_light_positive,
    },
    hintText: {
      flex: 1,
    },
    footer: {
      paddingHorizontal: theme.page_padding,
      paddingTop: theme.page_padding,
    },
  });

export default styles;
