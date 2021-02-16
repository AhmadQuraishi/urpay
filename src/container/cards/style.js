import {StyleSheet} from "react-native";
import {AppStyles} from "../../App.style";

const btHeight = 40;
const style = StyleSheet.create({
  activity: {
    backgroundColor: "pink",
  },
  mainContainer: {
    flex: 1,
    flexDirection: "column",
    // backgroundColor:"blue",
    //height:100,

  },
  tapAndPay: {
    borderWidth: 1,
    borderColor: AppStyles.base_color_4,
    borderRadius: 20,
    marginHorizontal: "10%",
    height: 200,
  },
  tapAndPayText: {
    marginTop: 20,
    textAlign: "center",
    color: AppStyles.base_color_6,
  },

  cardContainer: {
    flex: 1,
    paddingHorizontal: AppStyles.page_padding + 35,
    //marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    //elevation: 5,
    marginHorizontal: AppStyles.page_padding,
    height: 150,

    transform: [{ translateY: -30 }],
    padding: AppStyles.page_padding,


  },
    addButton: {
      position: "absolute",
      //  height: 150,
      // width: '100%',
      alignItems: "center",
      marginBottom: 20,
      bottom: 11,
      //backgroundColor: "pink"
    },
  cards: {
    position: "absolute",
    height: 200,
    width: "100%",

  },
  containerCardDetail: {
    position: "relative",

  },

  appleButton: {
    alignItems: "center",
  },
  tapAndPayOpen: {

    borderWidth: 1,
    borderColor: AppStyles.base_color_4,
    borderRadius: 50,
    marginHorizontal: "10%",
    height: 200,
    top: 500,

  },
  lastTransactionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 20,
    marginTop: 0,
    marginHorizontal: 20,
    top: -30,
  },
  transactionsDetailsCompany: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  pageContainer: {
    //backgroundColor:"blue",
  },


});
export default style;
