import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    itemContainer: {
      width: '100%',
    },
    card: {
      width: '100%',
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    textContainer: {
      flex: 1,
      flexDirection: 'column',
      gap: 4,
    },
    walletName: {
      textTransform: 'capitalize',
    },
    countryName: {
      marginTop: 2,
    },
  });

export default styles;
