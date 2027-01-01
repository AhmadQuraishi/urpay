import {StyleSheet} from 'react-native';

const styles = () =>
  StyleSheet.create({
    groupsContainer: {
      gap: 16,
      marginTop: 16,
    },
    groupBlock: {
      gap: 6,
    },
    bulletList: {
      gap: 4,
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 6,
    },
    bulletDot: {
      marginTop: 2,
    },
    bulletTextItem: {
      flex: 1,
    },
  });

export default styles;
