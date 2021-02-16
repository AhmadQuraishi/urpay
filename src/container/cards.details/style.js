import { StyleSheet } from "react-native";
import { AppStyles } from "../../App.style";

const style = StyleSheet.create({

  mainContainer: {
    flex: 1,
    // backgroundColor: "transparent",
    alignItems: "center",
    // backgroundColor:"blue",
    //  paddingTop: 0,
    //marginTop:0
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
    minWidth: 150,
    shadowRadius: 5,
    shadowOpacity: 1,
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
    backgroundColor: "transparent",

  },
  hrLine: {
    height: 10,
    borderBottomWidth: 5,
    borderBottomColor: AppStyles.base_color_3,
  },
  cardFunctionList: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 15,
    width: "100%",
    // backgroundColor:'transparent',
  },
  // functionPlaceContainer: {
  //   //flex:1,
  //   //flexDirection: "row",
  //   justifyContent: "space-between",
  //   backgroundColor: AppStyles.base_color_10,
  //   paddingTop: AppStyles.page_padding + 10,
  //   paddingBottom: AppStyles.page_padding,
  //   //borderTopLeftRadius:0 ,
  //   borderRadius: 0,
  //   // paddingHorizontal: 0,
  //   // borderRadius: 0,
  //   marginBottom: 0,
  //   // top: 400,
  //   //alignItems: "flex-start",
  // },
  // functionsLine:{
  //   marginHorizontal:0,
  //   borderBottomWidth:1,
  //   borderBottomColor: AppStyles.base_color_9,
  // },
  functionListContainer: {
    //margin: 10,

  },
  functionPlaceContainer: {
    backgroundColor: AppStyles.base_color_10,
    paddingTop: AppStyles.page_padding + 10,
    paddingBottom: AppStyles.page_padding,
    paddingHorizontal: 0,
    borderRadius: 0,
    marginBottom: 10,


  },

  functionItemBorder: {
    width: 1,
    backgroundColor: AppStyles.base_color_8,
  },


});

export default style;
