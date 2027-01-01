import {StyleSheet} from 'react-native';

const styles = AppStylesV2 =>
  StyleSheet.create({
    modalContainer: {
      flexDirection: 'column',
      justifyContent: 'space-around',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    modalTextContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginTop: 30,
      paddingBottom: 16,
    },
    modalButtonsContainer: {
      width: '100%',
      gap: 8,
    },
    modalButton: {
      width: '100%',
      marginTop: 8,
    },
  });

export default styles;
