import { StyleSheet } from 'react-native';
import i18n from 'src/i18next/i18n';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    },
    currency: {
      marginBottom: 2,
      fontWeight: 'bold',
    },
    mainIcon: {
      backgroundColor: AppStylesV2.background_light_10,
      width: 34,
      height: 34,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 50,
    },
    balanceComponent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginBottom: 4,
    },
    balanceShowingContainer: {
      minHeight: 75,
      justifyContent: 'center',
      alignItems: 'center',
    },
    vCashButton: {
      marginBottom: AppStylesV2.page_padding,
      paddingVertical: 8,
      paddingStart: 8,
      paddingEnd: 8,
      borderWidth: 1,
      borderColor: `${AppStylesV2.button_tertiary?.slice(0, 7)}80`,
      backgroundColor: AppStylesV2.button_tertiary_inverted,
    },
    hideText: {
      textTransform: 'capitalize',
      fontFamily: i18n.language === 'ar' ? 'SF Arabic' : 'SF Pro',
    },
    pendingBalance: {
      marginTop: 4,
      flexDirection: 'row',
      justifyContent: 'center',
    },
  });

export default style;
