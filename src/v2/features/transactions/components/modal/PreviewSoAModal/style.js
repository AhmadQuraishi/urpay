import {Dimensions, StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: 'border_default',
    },
    closeButton: {
      padding: 8,
    },
    title: {
      flex: 1,
      marginHorizontal: 16,
    },
    shareButton: {
      padding: 8,
    },
    content: {
      flex: 1,
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
    pdf: {
      width: Dimensions.get('window').width,
      height: Dimensions.get('window').height / 1.5,
      backgroundColor: 'background_default',
      justifyContent: 'flex-start',
    },
    content_action: AppStylesV2.content_action,
  });

export default styles;
