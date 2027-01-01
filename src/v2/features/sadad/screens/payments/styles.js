import {Platform, StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    style: {
      paddingBottom: AppStylesV2.page_padding + (Platform.OS === 'ios' ? 48 : 0)
    },

  });

export default styles;
