import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    childrenContainer: {
      width: '100%',
      marginTop: 32,
      marginBottom: AppStylesV2.page_padding,
      gap:8
    },
    description: {
      marginTop: 24,
      marginBottom: 0,
    },
    dashedSeparator: {
      height: 1,
      backgroundColor: AppStylesV2.border_default,
      marginBottom: 16,
      borderStyle: 'dashed',
    },
    cellViewStyle: {
      marginBottom: 8,
    },
    cellContentStyle: {
      paddingHorizontal: 0,
      paddingVertical: 0,
    },
    transparentBg: {
      backgroundColor: 'transparent',
      paddingHorizontal: 0,
      paddingVertical: 0,
    },
  });

export default styles;
