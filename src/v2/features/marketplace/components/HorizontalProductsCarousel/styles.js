import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingTop: 30,
    },
    flexRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    cardsSlider: {
      paddingTop: 16,
      paddingStart: AppStylesV2.page_padding,
    },
    card: {
      marginEnd: 8,
    },
    pt16: {
      paddingTop: 16,
    },
  });
export default styles;
