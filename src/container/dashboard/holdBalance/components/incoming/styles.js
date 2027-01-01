import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    indicator: {
      marginVertical: AppStylesV2.page_padding,
      justifyContent: 'center',
      alignItems: 'center',
    },
    cardTitle: {
      marginTop: 24,
    },
  });

export default styles;
