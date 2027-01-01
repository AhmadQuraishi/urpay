import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 30,
    },
    content: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 15,
      flex: 1,
    },
    icon: {
      marginBottom: 25,
    },
    title: {
      marginBottom: 15,
      textAlign: 'center',
    },
    titleWithIcon: {
      marginTop: 0,
    },
    description: {
      textAlign: 'center',
      paddingHorizontal: 12,
    },
    actions: {
      width: '100%',
    },
    spacer: {
      height: 8,
    },
    content_negative: AppStylesV2.content_negative,
  });

export default styles;
