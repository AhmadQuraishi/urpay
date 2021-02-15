import {StyleSheet} from "react-native";
import {AppStyles} from "../../App.style";

const btHeight = 40;
const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        flexDirection: 'column',
      //backgroundColor:'transparent',
    },
    cardContainer: {
      flex: 1,
      paddingHorizontal: AppStyles.page_padding + 35,
      marginTop: 20,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      alignSelf: "center",
      elevation: 5,
      marginHorizontal: AppStyles.page_padding,
      height: 60,
      backgroundColor: "transparent",
      transform: [{ translateY: -100 }],
      padding: AppStyles.page_padding,
      zIndex: 3,
      flexWrap: "wrap",

      // paddingBottom: 40,
    },

    addButton: {
        position: 'absolute',
        height: 150,
        width: '100%',
        alignItems: 'center',
        marginBottom:10,
        bottom:11,
    },
    cards: {
        position: 'absolute',
        height: 150,
        width: '100%',},
    containerCardDetail:{
      //  position:"relative",
    },
  marketPlaceContainer: {
    backgroundColor: AppStyles.base_color_10,
    paddingTop: AppStyles.page_padding + 10,
    paddingBottom: AppStyles.page_padding,
    paddingHorizontal: 0,
    borderRadius: 0,
    marginBottom: 10,

  },
  appleButton: {
    flex: 1,
    alignItems: "center",
    top: 150,
  },


});
export default style;
