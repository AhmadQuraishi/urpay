import {StyleSheet} from 'react-native';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {marginBottom: 8},
    voucherContainer: {
      backgroundColor: AppStylesV2.background_default,
      marginTop: 16,
      padding: 10,
      borderRadius: 10,
    },
    withQuantityButtons: {
      backgroundColor: 'transparent',
      paddingHorizontal: 0,
    },
    flexRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      columnGap: 28,
      borderRadius: 100,
      backgroundColor: AppStylesV2.background_light,
      ...AppStylesV2.shadow(),
    },
  });
