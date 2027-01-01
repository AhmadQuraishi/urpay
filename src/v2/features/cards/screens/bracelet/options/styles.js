import {StyleSheet} from 'react-native';
import {I18nManager} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    topCard: {
      backgroundColor: AppStylesV2.background_light,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
    },
    list: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    },
    option: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      width: 218,
      height: 106,
    },
    bottomCard: {
      marginTop: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding,
      rowGap: AppStylesV2.page_padding,
    },
    selector: {
      width: 55,
      justifyContent: 'center',
      alignItems: 'center',
    },
    circle: {
      borderWidth: 2.5,
      borderRadius: 20,
    },
    active: {
      borderColor: AppStylesV2.border_light_accent,
      width: 42,
      height: 42,
    },
    inactive: {
      borderColor: 'transparent',
      width: 32,
      height: 32,
    },
    indicator: {
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: I18nManager.isRTL ? 'flex-end' : 'flex-start',
    },
  });

export default styles;
