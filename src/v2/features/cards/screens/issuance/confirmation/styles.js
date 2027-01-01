import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    checkBox: {
      marginHorizontal: 16,
      marginTop: 8,
    },
    sectionHeader: {
      marginBottom: 16,
    },
    card: {
      padding: 16,
    },
    container: {
      gap: 24,
      flexDirection: 'column',
    },
    amount: AppStylesV2.background_light,
    checkBoxContainer: { paddingHorizontal: 8 },
    infoContainer: {
      flexDirection: 'row',
      gap: 8,
    },
    infoIcon: AppStylesV2.neutrals_500,
  });

export default styles;
