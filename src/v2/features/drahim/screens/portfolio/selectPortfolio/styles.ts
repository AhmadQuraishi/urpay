import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      gap: 16,
    },
    card: {
      gap: 12,
      padding: 16,
    },
    cardSelected: {
      borderWidth: 2,
      borderColor: AppStylesV2.border_action,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    returnsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    trend: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    tagsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
  });

export default styles;
