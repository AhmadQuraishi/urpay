import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    screenStyle: {
      flex: 1,
      backgroundColor: AppStylesV2.background_action,
    },
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      gap: 24,
    },
    logoContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    card: {
      width: '100%',
      padding: 20,
    },
    cardContent: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardTitle: {
      textAlign: 'center',
      marginBottom: 10,
      marginTop:35
    },
    qrCodeWrapper: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 8,
    },
    shareTitle:{
      marginVertical:10,
      alignSelf:"center"
    }
  });

export default styles;
