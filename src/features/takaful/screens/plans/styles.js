import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      borderRadius: 24,
      padding: AppStylesV2.page_padding,
      paddingTop: 24,
      ...AppStylesV2.shadow(),
    },
    listContainer: {
      paddingVertical: AppStylesV2.page_padding,
      marginBottom: 0,
    },
    listItem: {flexDirection: 'row', gap: 12, marginBottom: 24},
    listText: {
      flexShrink: 1,
      marginRight: 16,
    },
  });
export default styles;
