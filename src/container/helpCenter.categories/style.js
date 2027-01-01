import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    CATcontainer: {
      flexDirection: 'row',
      borderRadius: 60,
      padding: 6,
      justifyContent: 'center',
      alignItems: 'center',
    },
    active: {
      backgroundColor: AppStylesV2.secondary_yellow,
    },
    inactive: {
      backgroundColor: AppStylesV2.background_light,
    },
  });

export default style;
