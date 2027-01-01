import {I18nManager, StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    container: {
      marginBottom: appStylesV2.page_padding,
    },
    keyboardAvoidingContainer: {
      flex: 1,
    },
    keyboardContainer: {
      backgroundColor: 'transparent',
      flex: 1,
    },
    keyboardContentContainer: {
      flexGrow: 1,
      justifyContent: 'flex-end',
    },
    amountDisplayContainer: {
      flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
      gap: 4,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: appStylesV2.page_padding,
    },
    amountBalanceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      marginTop: appStylesV2.page_padding,
    },
    keyboardChildrenContainer: {
      marginBottom: appStylesV2.page_padding,
    },
    suggestedAmountsContainer: {
      marginHorizontal: appStylesV2.page_padding,
    },
    footerContainer: {
      marginHorizontal: appStylesV2.page_padding,
    },
    footerCompact: {
      paddingBottom: 8,
    },
    button: {},
    currencyTabsContainer: {},
  });
