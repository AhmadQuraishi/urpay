import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      marginBottom: 12,
    },
    dateRow: {
      flexDirection: 'row',
      gap: 12,
    },
    dateField: {
      flex: 1,
    },
    statusList: {
      gap: 16,
    },
  });

export default styles;
