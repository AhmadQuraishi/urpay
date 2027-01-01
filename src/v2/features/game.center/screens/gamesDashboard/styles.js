import {StyleSheet} from 'react-native';

const styles = AppStylesV2 =>
  StyleSheet.create({
   
    welcomeRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    sectionHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    gridRow: {
      flexDirection: 'row',
      marginBottom: 4,
    },
    gridCell: {
      flex: 1,
    },
    content_action: AppStylesV2.content_action,
  });

export default styles;
