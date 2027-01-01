import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {marginBottom: 8},
    voucherContainer: {
      backgroundColor: AppStylesV2.skeleton_primary,
      marginTop: 16,
      padding: 10,
      borderRadius: 10,
    },
  });
