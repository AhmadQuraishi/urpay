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
    //flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: 15,
    marginHorizontal: 30,
    alignItems: "center",
    alignSelf: "center",
    shadowOffset: { width: 0, height: 0 },
    minWidth: 100,
    shadowRadius: 5,
    shadowOpacity: 1,
    shadowColor: `rgba(0, 0, 0, 0.3)`,
    // elevation: 5,
    //marginHorizontal: AppStyles.page_padding,
    borderRadius: 60 / 2,
    height: 60,
    backgroundColor: AppStyles.base_color_10,
    transform: [{ translateY: -30 }],
    zIndex: 130,
    elevation: 2


  },
  actionContainer: {
    flex: 1,
    marginHorizontal: 12,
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
    paddingTop: 50,
    // paddingBottom: AppStyles.page_padding,
    paddingHorizontal: 20,
    borderRadius: 0,
    //marginTop: 20,
    //flex:1,
    zIndex: 12,
    top: -50,

  },


  functionItemBorder: {
    height: 1,
    backgroundColor: AppStyles.base_color_8,
    marginHorizontal: 20,
    marginVertical: 10,
  },


});

export default style;
