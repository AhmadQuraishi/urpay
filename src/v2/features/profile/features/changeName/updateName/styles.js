import {StyleSheet} from 'react-native';

const styles = appStylesV2 =>
  StyleSheet.create({
    container: {
      flex: 1,
      gap: appStylesV2.page_padding,
    },
    inputWrapper: {
      gap: appStylesV2.page_padding / 2,
    },
    infoCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: appStylesV2.page_padding / 2,
      padding: appStylesV2.page_padding,
      borderRadius: appStylesV2.border_radius,
      backgroundColor: appStylesV2.background_light_accent,
      borderWidth: 1,
      borderColor: appStylesV2.content_accent,
    },
  });

export default styles;
