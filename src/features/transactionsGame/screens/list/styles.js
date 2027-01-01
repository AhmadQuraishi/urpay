import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) => {
  return StyleSheet.create({
    list: {
      flexGrow: 1,
      paddingBottom: 24,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    tabs: {
      marginBottom: 10,
      marginHorizontal: AppStylesV2.page_padding,
    },
    indicator: {
      marginVertical: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyView: {
      marginBottom: 100,
    },
  });
};

export default styles;
