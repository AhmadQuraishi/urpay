import { Platform, StyleSheet } from "react-native";
import { AppStyles } from "../../App.style";


const leftMargin = 20;
const style = StyleSheet.create({
  cardContainer: {
    shadowColor: AppStyles.primary_color_1,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 5,

    zIndex: 1,
  },
  mainContainer: {
    width: "100%",
    height: 160,
    borderRadius: 10,

  },

  SIMIcon: {
    position: "absolute",
    top: 20,
    left: leftMargin,
  },

  textContainer: {
    position: "absolute",
    bottom: 20,
    marginLeft: leftMargin,
  },
  cardNumber: {
    color: AppStyles.base_color_10,
    letterSpacing: 1,
    marginBottom: 2,

  },
  name: {
    color: AppStyles.base_color_10,
  },
  columnOne: {

    color: "red",
  },
  columnTwo: {
    paddingLeft: 5,
    color: "red",
  },
  title2: {
    color: AppStyles.body_bg_color_8,
    fontWeight: "bold",
    fontSize: 12,
  },
  title: {
    color: AppStyles.base_color_5,
    fontSize: 12,


  },
  rowContainer: {
    padding: 20,
    paddingHorizontal: 40,
    flexDirection: "row",
    justifyContent: "space-evenly",
    top: Platform.OS==="ios"?199:0,
  },
  columnLine: {
    borderRightWidth: 1,
    borderRightColor: AppStyles.base_color_7,
  },
  cardTab: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    alignContent: "center",
    backgroundColor: AppStyles.body_bg_color_5,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    height: 60,
    width: 250,
    // top: 140,
  },
  tabText: {
    //top: -20,
    justifyContent: "center",
    alignContent: "center",
    color: AppStyles.primary_color_2,
    fontSize: 14,
    fontWeight: "bold",
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  centerTab: {
    flex: 1,
    alignItems: "center",
    alignContent: "center",
    justifyContent: "center",

  },
  icon: {
    top: 6,
    right: 5,

  },
  maskPan: {
    color: AppStyles.body_bg_color_5,
    fontWeight: "bold",
    fontSize: 14,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  dateText: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default style;
