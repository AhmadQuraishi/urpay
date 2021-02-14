import { StyleSheet } from "react-native";
import { AppStyles } from "../../App.style";

const style = StyleSheet.create({

  mainContainer: {
    flex: 1,
    //position:'absolute',
    //padding: 20,
    //flexDirection: "column",
    //marginBottom: 10,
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
    top: 20,
    zIndex: 1,
  },
  actionContainer: {
    // marginHorizontal: 15,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  cardFunctionList: {
    width: "100%",
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  marketPlaceContainer: {
    backgroundColor: AppStyles.base_color_10,
    paddingTop: AppStyles.page_padding + 10,
    paddingBottom: AppStyles.page_padding,
    paddingHorizontal: 0,
    borderRadius: 0,
    marginBottom: 10,

  },

});

export default style;
