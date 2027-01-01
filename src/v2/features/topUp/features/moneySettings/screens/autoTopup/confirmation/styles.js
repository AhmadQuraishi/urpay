import { StyleSheet } from "react-native";

const styles = (AppStylesV2) =>
  StyleSheet.create({
    checkBox: {
      marginHorizontal: 16,
      marginTop: 8,
    },

    infoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginTop:8
    },
    infoIcon: AppStylesV2.neutrals_500,
    contentContainer: {
      gap: 16,
    },
    infoTextStyle: {
      flex: 1,
    },
  });   

export default styles;