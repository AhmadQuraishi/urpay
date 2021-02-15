import { StyleSheet } from "react-native";
import { AppStyles } from "../../App.style";

const style = StyleSheet.create({

  mainContainer: {
    flex: 1,
    position: "absolute",
    padding: 20,
    flexDirection: "column",
    // marginBottom: 10,
    backgroundColor: "transparent",
    alignItems: "center",

  },
  addApple: {
    height: 60,
    width: 160,
    borderRadius: 10,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
    top: 380,
    //
  },
  appleText: {
    color: "white",
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    alignItems: "center",
    alignSelf: "center",
    shadowOffset: { width: 0, height: 0 },
    minWidth: 150,
    shadowRadius: 5,
    shadowOpacity: 1,
    shadowColor: `rgba(0, 0, 0, 0.3)`,
    elevation: 5,
    marginHorizontal: AppStyles.page_padding,
    borderRadius: 60 / 2,
    height: 60,
    backgroundColor: AppStyles.base_color_10,
    // transform: [{translateY: -30}],
    top: 400,
    zIndex: 1,
  },
  actionContainer: {
    marginHorizontal: 15,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    //width:"100%",

  },
  hrLine: {
    // height: 10,
    // borderBottomWidth :5,
    // borderBottomColor:AppStyles.base_color_3,
  },
  cardFunctionList: {
    width: "100%",
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  functionPlaceContainer: {
    backgroundColor: AppStyles.base_color_10,
    paddingTop: AppStyles.page_padding + 10,
    paddingBottom: AppStyles.page_padding,
    // paddingHorizontal: 0,
    // borderRadius: 0,
    // marginBottom: 10,
    top: 400,
    alignItems: "flex-start",
    // justifyContent:"flex-start"
  },

});

export default style;
