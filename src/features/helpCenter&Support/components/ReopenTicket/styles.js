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
      paddingBottom: 32,
      alignItems: 'center',
    },
    dragIndicator: {
      width: 64,
      height: 5,
      borderRadius: 2.5,
      backgroundColor: AppStylesV2.border_default,
      alignSelf: 'center',
      marginBottom: 24,
    },

    noThanksBtn: {
      width: '100%',
      marginBottom: 16,
    },
    reopenBtn: {
      width: '100%',
    },
  });
