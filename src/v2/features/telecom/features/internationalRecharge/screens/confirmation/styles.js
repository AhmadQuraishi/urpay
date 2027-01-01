import {StyleSheet} from 'react-native';

const styles = AppStylesV2 =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    card: {
      marginBottom: 16,
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    iconWrapper: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: AppStylesV2.background_surface,
      justifyContent: 'center',
      alignItems: 'center',
    },
    mobileText: {
      marginLeft: 8,
    },
  });

export default styles;

