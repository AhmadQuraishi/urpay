import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    card: {
      marginBottom: 12,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    date: {
      marginTop: 4,
    },
    avatarRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 16,
    },
    nameText: {
      marginLeft: 10,
    },
    buttonsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 20,
    },
    buttonHalf: {
      flex: 1,
    },
    buttonSpacing: {
      width: 12,
    },
  });

export default styles;
