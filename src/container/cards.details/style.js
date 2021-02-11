import { StyleSheet } from "react-native";
import { AppStyles } from "../../App.style";

const style = StyleSheet.create({

  mainContainer: {
    position:'absolute',
    padding: 20,
    flexDirection: "column",
    marginBottom: 10,
    top: 150,
  },
  columnOne: {

    color: "red",
  },
  columnTwo: {
    paddingLeft: 5,
    color: "red",
  },
  title: {
    color: AppStyles.body_bg_color_8,
  },
  title2: {
    color: AppStyles.body_bg_color_7,
  },
  rowContainer: {
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  columnLine: {
    borderRightWidth: 1,
    borderRightColor: AppStyles.body_bg_color_7,
  },

});

export default style;
