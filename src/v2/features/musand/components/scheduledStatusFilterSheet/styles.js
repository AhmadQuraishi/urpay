import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      // gap: 20,
    },
    sheetContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    footerContainer: {
      // marginBottom: 50,
      flexDirection: 'row',
      // paddingHorizontal: 16,
      gap: 12,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 24,
    },
    content: {
      // flexDirection: 'row',
      // justifyContent: 'space-between',
      marginVertical: 12,
      // alignItems: 'center'
    },
    // filterItem: {
    //   // flexDirection: 'row',
    //   // alignItems: 'center',
    //   // gap: 8,
    // },
    // iconBg: AppStylesV2.button_secondary,
  });

export default styles;
