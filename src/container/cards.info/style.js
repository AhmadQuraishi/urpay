import { StyleSheet } from "react-native";
import { AppStyles } from "../../App.style";

const style = StyleSheet.create({
  tapAndPay: {
    marginVertical: "10%",
    padding: 10,
    borderWidth: 1,
    borderColor: AppStyles.base_color_4,
    borderRadius: 15,
    marginHorizontal: "10%",
    height: 210,
    // alignItems:"flex-start",
    justifyContent: "space-evenly",
  },
  tapAndPayText: {
    // marginTop: 20,
    padding: 10,
    textAlign: "left",
    color: AppStyles.base_color_6,
    fontSize: 14,
    alignItems: "flex-start",
  },
  apiText: {
    padding: 10,
    // paddingBottom:1,
    color: AppStyles.base_color_10,
    //textAlign: "center",
    alignItems: "flex-start",
    fontSize: 14,
  },
  columnLine: {
    borderRightWidth: 1,
    borderRightColor: AppStyles.base_color_7,
  },
  apiNumber: {
    padding: 10,
    color: AppStyles.base_color_10,
    alignItems: "flex-start",
    fontSize: 14,
    // textAlign: "left",
  },
});

export default style;
