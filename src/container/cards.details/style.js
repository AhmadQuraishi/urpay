import { StyleSheet } from "react-native";
import { AppStyles } from "../../App.style";

const style = StyleSheet.create({

  mainContainer: {
    //fontSize: 10,
    //top: -150,
    //marginTop: 0,

  },
  appleButton: {
    justifyContent: "center",
    alignItems: "center",
    opacity:0
  },
  addApple: {
    height: 60,
    width: 160,
    borderRadius: 10,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  appleText: {
    color: "white",
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    shadowOffset: { width: 0, height: 0 },
    minWidth: 200,
    shadowRadius: 5,
    shadowOpacity: 5,
    shadowColor: `rgba(0, 0, 0, 0.05)`,
    elevation: 5,
    marginHorizontal: AppStyles.page_padding,
    borderRadius: 60 / 2,
    height: 60,
    backgroundColor: AppStyles.base_color_10,
    transform: [{ translateY: -30 }],
    top: 40,
    zIndex: 1,

  },
  actionContainer: {
    marginHorizontal: 15,
    //flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    //width:"100%",
    // backgroundColor: "transparent",
  },
  cardFunctionList: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 15,
  },


  functionPlaceContainer: {
    backgroundColor: AppStyles.base_color_10,
    //paddingTop: AppStyles.page_padding + 10,
    // paddingBottom: AppStyles.page_padding,
    paddingHorizontal: 0,
    borderRadius: 0,
    // marginBottom: 10,
    //flex:1,
    //top:-200
  },


  functionItemBorder: {
    height: 1,
    backgroundColor: AppStyles.base_color_8,
    marginHorizontal: 20,
    marginVertical: 10,
  },


});

export default style;
