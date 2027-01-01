import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    sectionButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    tailSection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    tailIconButton: {
      paddingHorizontal: 8,
      paddingVertical: 6,
    },
  });

export default styles;
