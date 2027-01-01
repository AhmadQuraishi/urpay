import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: AppStylesV2.page_padding,
    },
    cardDetails: {
      overflow: 'hidden',
      gap: 0,
    },
    amountContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: AppStylesV2.border_radius_24,
    },
    divider: {
      height: 1,
      backgroundColor: AppStylesV2.border_default,
      marginVertical: 12,
    },
  });

export default styles;
