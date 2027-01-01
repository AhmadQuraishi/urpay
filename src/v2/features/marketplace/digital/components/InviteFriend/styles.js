import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    modalContent: {
      flexDirection: 'row',
      justifyContent: 'center',
      padding: 20,
    },
    button: {
      marginBottom: 8,
    },
    titleText: {
      fontSize: 24,
      fontWeight: 'regular',
      textAlign: 'center',
    },
    descriptionText: {
      paddingTop: 16,
      paddingBottom: 32,
      color: AppStylesV2.content_paragraph,
      fontSize: 16,
      fontStyle: 'normal',
      fontWeight: '400',
      letterSpacing: -0.8,
      textAlign: 'center',
    },
  });

export default style;
