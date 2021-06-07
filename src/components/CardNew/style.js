import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const leftMargin = 20;
const style = StyleSheet.create({
  touchable: {
    // height: '42%',
    // width: '80%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 90,

    //  borderRadius:20,
    // backgroundColor: AppStyles.supporting_color_2,
  },
  card: {
    //flex:1,
    // height:"65%",
    // width: '100%',
    // backgroundColor:AppStyles.supporting_color_2,
    // borderRadius:20,
    // padding:10,
    justifyContent: 'center',
    alignItems: 'flex-start',
    //paddingBottom:20,
  },
  sim: {},
  visa: {},
  icon: {},
  signature: {
    backgroundColor: AppStyles.base_color_10,
    width: 120,
    // height: '20%',
    //marginBottom: 15,
    borderBottomColor: 'white',
    borderBottomWidth: 0.2,
    marginBottom: 10,
    //lineHeight: 4,
  },
  cardNumber: {
    color: AppStyles.base_color_10,
    letterSpacing: 1,

    // marginBottom: -92,
    //lineHeight: -250,

    // justifyContent: 'center',
    // transform: [{rotate: '-90deg'}],
  },
  expires: {
    color: AppStyles.base_color_10,
    letterSpacing: 1,
    marginBottom: 2,
    fontSize: 6,
  },
  data: {
    color: AppStyles.base_color_10,
    justifyContent: 'flex-start',
    letterSpacing: 1,
    marginBottom: 2,
    // fontSize: 12,

    //  transform: [{rotate: '-90deg'}],
  },
  dateContainer: {
    flexDirection: 'row',
    //alignItems: "center",
    justifyContent: 'space-between',
    paddingBottom: 2,
    //  padding:10,

    // transform: [{rotate: '-90deg'}],
  },
  cardNumberContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    //   padding:10,
    // justifyContent:"flex-end",
    //alignItems:"flex-end",

    // bottom:10,
  },
  cardHolderContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    marginBottom: 10,
    borderBottomWidth: 1,
    color: AppStyles.base_color_10,
    borderColor: AppStyles.base_color_10,
    // width: '80%',
    // transform: [{rotate: '-90deg'}],
  },
  cardHolderName: {
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    marginBottom: 10,
    borderBottomWidth: 1,
    color: AppStyles.base_color_10,
    borderColor: AppStyles.base_color_10,
    //  width: '80%',
    //transform: [{rotate: '135deg'}],
    // paddingBottom: 5,
  },
  cardHolderSig: {
    color: AppStyles.base_color_10,
    // width:"80%",
    // paddingBottom: 5,
  },
  transform: {
    //  transform: [{rotate: '-90deg'}],
  },
});

export default style;
