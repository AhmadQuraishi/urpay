import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    itemsRow: {
      flexDirection: 'row',
      alignItems: 'stretch',
      columnGap: 14,
    },
    fill: {
      flex: 1,
    },
    cardsSlider: {
      paddingStart: AppStylesV2.page_padding,
      paddingBottom: 12,
    },
  });
export default styles;
