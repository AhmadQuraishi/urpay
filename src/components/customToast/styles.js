import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: 15,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      right: 0,
      left: 0,
    },
    toastContainer: {
      paddingHorizontal: 15,
      paddingBottom: 30,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      right: 0,
      left: 0,
      flex: 1,
    },
    toastView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      borderRadius: 20,
      padding: 16,
      elevation: 100,
    },
    text: {
      color: AppStylesV2.content_inverted,
      textAlign: 'left',
      flex: 1,
      marginHorizontal: 5,
      paddingHorizontal: 5,
    },
    iconContainer: {
      backgroundColor: AppStylesV2.background_light_10,
      height: 34,
      width: 34,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

export default styles;
