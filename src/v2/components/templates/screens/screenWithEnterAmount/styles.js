import { StyleSheet } from "react-native";


const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignContent:'center',
      marginBottom: AppStylesV2.page_padding,
    },
    amountLabelTextColor: AppStylesV2.content_paragraph,
    amountLabelContainer: {
      flexDirection: 'row',
      gap: 4,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop:16
    },
    amountBalanceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      marginTop: 16,
    },
    currencyTabsContainer: {
      marginBottom: AppStylesV2.page_padding,
    },
    childrenContainer: {
      marginTop: AppStylesV2.page_padding,
    },
    remainingLimitContainer: {
      flexDirection: 'row',
      gap: 4,
      alignItems: 'center',
      justifyContent: 'center',
    },
    button: {
     
    },
    suggestedAmountsContainer:{
    marginHorizontal:16
    },
    // footerContainer:{
    //   // marginHorizontal:16
    // },
    footerCompact: {
      paddingBottom: 8,
    },

  });

export default styles;