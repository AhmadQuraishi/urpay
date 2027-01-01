import { StyleSheet } from "react-native";

const styles = (AppStylesV2) =>
  StyleSheet.create({

    mainContainer: {
      gap: 24,
    },
    reasonCard: {
      padding: 16,
      gap: 16,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 16,
    },
    checkBoxStyle: {
      marginHorizontal: 16,
      marginTop: 8,
      marginBottom: 8,
    },
   
    reasonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
   
    editButton: {
      alignSelf: 'flex-end',
      padding: 8,
    },
  });

export default styles;
