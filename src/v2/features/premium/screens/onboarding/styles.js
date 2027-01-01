import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      rowGap: 5,
    },
    screen: {
      backgroundColor: AppStylesV2.premium,
    },
    footer: {
      backgroundColor: AppStylesV2.premium,
    },
  });

export default styles;
