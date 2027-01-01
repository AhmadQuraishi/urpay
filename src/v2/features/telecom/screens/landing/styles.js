import { StyleSheet } from "react-native";

 const styles = (AppStylesV2) => StyleSheet.create({
    container: {
      marginTop:8,
       flexDirection: 'row',
       gap:10,
       flex:1,
       marginBottom :24
    },
    orderHistoryContainer: {
       gap: 21,
       paddingTop: 16,
    },
    orderHistoryCard: {
       paddingTop: 16,
    },
    amountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap:5
  },
  
});

export default styles;