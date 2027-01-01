import {StyleSheet} from 'react-native';
import {QATTA_CARD_VARIANTS} from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
    },

    title: {
      marginBottom: 24,
    },
    cardContainer: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      gap: 16,
      marginBottom: 16,
      height: 98,
    },
    footerContainer: {
      flexDirection: 'row',
      gap: 16,
    },
    footerButton: {
      flex: 1,
    },
    [QATTA_CARD_VARIANTS.DEFAULT]: {
      borderWidth: 0,
      color: AppStylesV2.content_paragraph,
    },
    [QATTA_CARD_VARIANTS.SELECTED]: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_action,
      color: AppStylesV2.content_action,
      backgroundColor: AppStylesV2.button_secondary,
    },
  });

export default styles;
