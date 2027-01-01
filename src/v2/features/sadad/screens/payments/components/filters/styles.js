import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      gap: 8,
    },
    list: {
      flexGrow: 1,
      paddingBottom: 120,
    },
    section: {
      paddingHorizontal: 0,
    },
    sticky: {
      paddingVertical: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    headerBtn:{
      paddingHorizontal: 0,
      padding: 0,
      minHeight: undefined,
      backgroundColor: 'transparent',
      }
  });

export default styles;
