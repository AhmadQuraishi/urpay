import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    section: {
      paddingHorizontal: 0,
    },
    list: {
      flexGrow: 1,
      paddingBottom: 120,
    },
    sticky: {
      paddingVertical: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
    },
  });

export default styles;
