import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    modal: {
      justifyContent: 'flex-end',
      margin: 0,
    },
    container: {
      backgroundColor: AppStylesV2.background_light,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingHorizontal: 20,
      paddingTop: 16,
      paddingBottom: 64,
    },
    icon: {
      marginBottom: 24,
      alignSelf: 'center',
    },
    title: {
      marginBottom: 8,
      textAlign: 'center',
      alignSelf: 'center',
    },
    subtitle: {
      marginBottom: 32,
      textAlign: 'center',
      alignSelf: 'center',
    },
    button: {
      width: '100%',
    },
  });
