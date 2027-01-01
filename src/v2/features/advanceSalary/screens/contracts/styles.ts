import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: appStylesV2.page_padding,
    },
    cardStyle: {
      paddingVertical: 16,
      borderColor: appStylesV2.border_default,
      borderWidth: 1,
      marginBottom: 16,
      paddingHorizontal: appStylesV2.page_padding,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    bottomContainer: {
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: appStylesV2.page_padding,
      borderTopWidth: 1,
      borderTopColor: appStylesV2.border_light,
      backgroundColor: appStylesV2.background_default,
    },
    cta: {
      backgroundColor: appStylesV2.background_action,
      paddingVertical: 14,
      borderRadius: appStylesV2.border_radius,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

export default styles;
