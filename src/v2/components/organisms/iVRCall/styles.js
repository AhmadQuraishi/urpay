import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      justifyContent: 'center',
      paddingHorizontal: 16,
      gap: 32,
    },
    icon: {
      alignSelf: 'center',
      width: 124,
      height: 119,
    },
    button: {
      position: 'absolute',
      bottom: 16,
      start: 16,
      end: 16,
    },
    ivrTitle: {
      textAlign: 'center',
      color: AppStylesV2.content_heading,
    },
    timerTitle: {
      marginTop: 32,
      fontSize: 32,
      textAlign: 'center',
      fontWeight: '700',
      color: AppStylesV2.background_action,
    },

    descriptionTitle: {
      marginTop: 16,
      color: AppStylesV2.content_paragraph,
    },
    loading: {
      marginTop: 32,
    },
    innerContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

export default styles;
