import {StyleSheet} from 'react-native';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      position: 'relative',
      justifyContent: 'center',
      alignItems: 'center',
    },
    svg: {
      position: 'absolute',
      top: 0,
      left: 0,
    },
    progressSvg: {
      position: 'absolute',
      top: 0,
      left: 0,
    },
    childrenContainer: {
      position: 'relative',
      zIndex: 1,
      padding: 4,
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
      minWidth: 100,
    },
  });

export default styles;
