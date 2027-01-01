import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: AppStylesV2.background_dark_40,
      justifyContent: 'center',
      alignItems: 'center',
      padding: AppStylesV2.page_padding,
    },
    container: {
      backgroundColor: AppStylesV2.background_light,
      elevation: 5,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding * 1.5,
      borderRadius: AppStylesV2.border_radius_16,
      width: '100%',
      justifyContent: 'flex-start',
      gap: AppStylesV2.page_padding,
    },
    buttonsRow: {
      flexDirection: 'row',
      gap: 12,
    },
    buttonsStyle: {
      flex: 1,
      width: '100%',
    },
  });

export default styles;
