import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    childrenContainer: {
      width: '100%',
      marginTop: 16,
    },
    dashedSeparator: {
      height: 1,
      backgroundColor: AppStylesV2.border_default,
      marginBottom: 16,
      borderStyle: 'dashed',
    },
    cellViewStyle: {
      marginBottom: 12,
    },
    transparentBg: {
      backgroundColor: 'transparent',
    },
  });

export default styles;
