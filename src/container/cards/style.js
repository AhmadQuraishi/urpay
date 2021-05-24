import {StyleSheet, Platform} from 'react-native';
import {AppStyles} from '../../App.style';

const btHeight = 40;
const style = StyleSheet.create({
  activity: {
    //backgroundColor: "pink",
  },
  mainContainer: {
    flex: 1,
    flexDirection: 'column',
    // backgroundColor:"blue",
    backgroundColor: 'transparent',
    //height:100,
  },
  tapAndPay: {
    borderWidth: 1,
    borderColor: AppStyles.base_color_4,
    borderRadius: 20,
    marginHorizontal: '10%',
    height: 200,
  },
  tapAndPayText: {
    marginTop: 20,
    textAlign: 'center',
    color: AppStyles.base_color_6,
  },
  cardContainer: {
    flex: 1,
    paddingHorizontal: AppStyles.page_padding + 35,
    //marginTop:40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    elevation: 5,
    marginHorizontal: AppStyles.page_padding,
    height: 60,
    backgroundColor: 'transparent',
    //transform: [{ translateY: -100 }],
  },
  addButton: {
    //position: "absolute",
    // flexDirection: "row",
    alignContent: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: 'center',
    elevation: 5,
    marginHorizontal: AppStyles.page_padding,
    // marginBottom: 40,
    //bottom: 30,
    top: 400,
    //backgroundColor: "pink"
  },
  cards: {
    position: Platform.OS === 'ios' ? 'absolute' : 'relative',
    height: 120,
    width: '85%',
    alignSelf: 'center',
    zIndex: 1,

    //zIndex:2,
  },
  containerCardDetail: {
    position: 'relative',
    backgroundColor: 'transparent',
  },
  appleButton: {
    alignItems: 'center',
  },
  tapAndPayOpen: {
    borderWidth: 1,
    borderColor: AppStyles.base_color_4,
    borderRadius: 50,
    marginHorizontal: '10%',
  },
  lastTransactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 8,
    marginTop: 0,
    marginHorizontal: 20,
    top: -30,
  },
  transactionsDetailsCompany: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pageContainer: {
    //backgroundColor:"blue",
  },
  storeName: {
    fontSize: 12,
  },
  currencyStyle: {
    fontSize: 12,
  },
});
export default style;
