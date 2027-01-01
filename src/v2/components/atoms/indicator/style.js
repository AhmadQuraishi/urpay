import { StyleSheet } from 'react-native';
import languageUtil from 'urpay/utils/languageUtil';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: 0,
      zIndex: 5,
      height: 16,
    },
    item: {
      marginHorizontal: 5,
      backgroundColor: AppStylesV2.content_action_light,
      borderRadius: AppStylesV2.border_radius_50,
    },
  });

export default style;
