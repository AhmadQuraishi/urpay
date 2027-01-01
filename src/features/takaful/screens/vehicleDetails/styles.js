import {StyleSheet} from 'react-native';
import i18n from 'src/i18next/i18n';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      borderWidth: 2,
      borderColor: AppStylesV2.content_heading,
      borderRadius: AppStylesV2.border_radius,
      flexDirection: i18n.language === 'ar' ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 90,
    },
    innerContainer: {
      justifyContent: 'space-between',
      width: '87%',
      paddingHorizontal: 16,
      flexDirection: i18n.language === 'ar' ? 'row-reverse' : 'row',
    },
    plateText: {
      letterSpacing: 0,
    },
    flagIconContainer: {
      alignSelf: 'center',
    },
    plateTextGroup: {
      flexDirection: i18n.language === 'ar' ? 'row-reverse' : 'row',
      gap: 5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    plateTextWrapper: {
      alignItems: 'center',
    },
    rightSideContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingRight: 5,
      ...(i18n.language === 'ar'
        ? {borderRightWidth: 2}
        : {borderLeftWidth: 2}),
      height: '100%',
      paddingHorizontal: 5,
      borderColor: AppStylesV2.content_heading,
    },
    ksAText: {
      flexDirection: 'column',
      alignItems: 'center',
    },
  });
export default styles;
