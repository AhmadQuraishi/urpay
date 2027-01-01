import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    header: {
      marginTop: 24,
      marginBottom: 12,
    },
    children: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    child: {
      width: '50%',
      paddingVertical: 6,
      paddingHorizontal: 8,
    },
  });

export default styles;
