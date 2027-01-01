import {StyleSheet, I18nManager} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    main: {
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_light,
      height: 34,
      borderRadius: 32,
      justifyContent: 'space-between',
      ...AppStylesV2.shadow(),
    },
    circleView: {
      backgroundColor: AppStylesV2.background_light,
      padding: 8,
      borderRadius: 20,
    },
  });

export default style;
