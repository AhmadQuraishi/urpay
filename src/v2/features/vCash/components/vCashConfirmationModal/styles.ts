import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (theme: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: theme.page_padding,
      paddingTop: theme.page_padding,
      alignItems: 'center',
      gap: theme.page_padding * 1.5,
    },
    handle: {
      width: 46,
      height: 4,
      borderRadius: theme.border_radius_sharp,
      backgroundColor: theme.neutrals_400,
    },
    body: {
      alignSelf: 'stretch',
      alignItems: 'center',
      gap: theme.page_padding,
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: theme.border_radius_50,
      backgroundColor: theme.background_light_accent,
    },
    warningIcon: {
      width: 48,
      height: 48,
    },
    services: {
      alignSelf: 'stretch',
      padding: theme.page_padding * 0.75,
      borderRadius: theme.border_radius_16,
      backgroundColor: theme.background_default,
    },
    preference: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.page_padding / 2,
    },
    checkbox: {
      width: 20,
      height: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxControl: {
      transform: [{ scale: 20 / 24 }],
    },
    actions: {
      flexDirection: 'row',
      gap: theme.page_padding,
      alignSelf: 'stretch',
    },
    button: {
      flex: 1,
    },
  });

export default styles;
