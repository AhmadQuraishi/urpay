import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 30,
    },
    icon: {
      marginBottom: 30,
    },
    content: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 15,
      flex: 1,
    },
    title: {
      marginBottom: 15,
    },
    description: {
      paddingHorizontal: 12,
    },
    actions: {
      width: '100%',
      marginTop: 20,
    },
    spacer: {
      height: 8,
    },
    content_negative: AppStylesV2.content_negative,
  });

export default styles;
