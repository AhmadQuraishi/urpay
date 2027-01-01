import { StyleSheet } from "react-native";

const styles = (AppStylesV2) =>
  StyleSheet.create({
    checkBox: {
      marginHorizontal: 16,
      marginTop: 8
    },
    sectionHeader: {
      marginBottom: 16,
    },
    container: {
      gap: 24,
      flexDirection: 'column',
    },
    amount: AppStylesV2.background_light,
    mainContainer: {
      gap: 24,
    },
    reasonCard: {
      padding: 16,
      gap: 12,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 16,
    },
    reasonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    reasonLabel: {
      fontWeight: 'bold',
    },
    editButton: {
      alignSelf: 'flex-end',
      padding: 8,
    },
    // Loader styles
    loader: {
      backgroundColor: AppStylesV2.background_light,
      opacity: 0.5,
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1000,
    },
  });

export default styles;
