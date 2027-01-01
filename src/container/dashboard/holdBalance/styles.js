import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    topContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    bottomContainer: {
      flex: 1,
    },
    tabs: {
      marginTop: 16,
      marginBottom: 32,
      marginHorizontal: AppStylesV2.page_padding,
    },
  });

export default styles;
