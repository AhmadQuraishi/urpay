import { StyleSheet } from 'react-native';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';

const style =
  StyleSheet.create({
    sheetContainer: { height: getScreenHight() * 0.8 },

  });

export default style;
