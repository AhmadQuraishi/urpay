import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    screenTitle: {
      marginBottom: 24,
    },
    termsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 20,
      gap: 8,
    },
    termsTextContainer: {
      flex: 1,
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 4,
    },
  });

export default styles;
