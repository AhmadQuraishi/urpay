import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    mainContainer: {marginBottom: 8},
    orderNumberContainer: {
      flexDirection: 'row',
      marginBottom: 16,
      justifyContent: 'space-between',
    },
    orderNumber: {marginBottom: 4},
    amountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    currencyStyle: {marginBottom: 2},
  });

export default styles;