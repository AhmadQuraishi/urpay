import { StyleSheet } from "react-native";
import { AppStyles } from "../../App.style";

const style = StyleSheet.create({
  pocketContainer: {

    // marginHorizontal:"12.5%",
    height: 150,
    width: "100%",
    backgroundColor: AppStyles.body_bg_color_4,
    top: 40,
    position: "absolute",

  },
  cardStatus: {

    marginVertical: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: "12.5%",
  },
  cardProduct: {
    alignItems: "flex-end",
  },
  textColor: {
    color: AppStyles.base_color_3,
    fontSize: 12,
  },
  textColor2: {
    color: AppStyles.base_color_5,
    fontSize: 12,
  },
});

export default style;
