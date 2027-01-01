import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    contentView: {marginTop: 30, padding: 16},
    labelText: {marginTop: 16},
  });
