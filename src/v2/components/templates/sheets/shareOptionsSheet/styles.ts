import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: AppStylesV2.page_padding,
    },
    header: {
       flex: 1,
      marginBottom: 16,
    },
    content: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: AppStylesV2.spacing_l,
    },
    shareItem: {
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
      backgroundColor: AppStylesV2.button_secondary,
      width: 100,
      height: 100,
      borderRadius: 12,
    },
    textColor: AppStylesV2.content_action,
    footerButton: {
      marginHorizontal: AppStylesV2.page_padding,
      marginBottom: AppStylesV2.spacing_m,
    },
  });

export default styles;
