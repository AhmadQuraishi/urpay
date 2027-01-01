import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      padding: AppStylesV2.page_padding / 2,
      borderRadius: AppStylesV2.border_radius,
      width: '100%',
      height: '100%',
      justifyContent: 'center',
    },
    card: {
      gap: 20,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      borderColor: AppStylesV2.border_default,
      borderWidth: 2,
      height: '100%',
      width: '100%',
      justifyContent: 'center',
    },

    imageCard: {
      borderRadius: AppStylesV2.border_radius,
      borderColor: AppStylesV2.border_default,
      borderWidth: 2,
      height: '100%',
      width: '100%',
      justifyContent: 'center',
    },
  });

export default styles;
