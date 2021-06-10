import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const style = StyleSheet.create({
  mainField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    //paddingHorizontal: 10,
    alignItems: 'center',
    backgroundColor: AppStyles.secondary_color_6,
    padding: 5,
    width: '100%',
    borderRadius: 6,
  },
  insideField: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  cvvAndExpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: AppStyles.secondary_color_6,
    padding: 5,
    borderRadius: 6,
  },
  button: {
    marginHorizontal: 10,
    marginVertical: 10,
    alignSelf: 'center',
  },
  cvvAndExp: {
    width: '48%',
    marginLeft: 6,
    // width: '50%',
    // marginVertical: '10%',
    // padding: 10,
    // borderWidth: 1,
    // borderColor: AppStyles.base_color_4,
    // borderRadius: 15,
    // // marginHorizontal: '10%',
    // height: 210,
    // // alignItems:"flex-start",
    // justifyContent: 'space-between',
  },
  tapAndPayText: {
    // width: '50%',
    // marginTop: 20,
    //justifyContent: 'space-between',
    padding: 10,
    textAlign: 'left',
    color: AppStyles.base_color_2,
    fontSize: 14,
    // alignItems: 'flex-end',
  },
  apiText: {
    padding: 10,
    // paddingBottom:1,
    color: AppStyles.base_color_2,
    //textAlign: "center",
    //alignItems: 'flex-start',
    fontSize: 14,
  },
  columnLine: {
    borderRightWidth: 1,
    borderRightColor: AppStyles.base_color_7,
  },
  apiNumber: {
    padding: 10,
    color: AppStyles.base_color_3,
    // alignItems: 'flex-start',
    fontSize: 14,
    // textAlign: "left",
  },
  animationContainer: {
    //flexDirection: 'row',
    // overflow: 'hidden',
  },
  mainContainer: {
    width: Util.Functions.GetDeviceDimensions().width,
    overflow: 'hidden',
  },

  mainContainer2: {
    alignItems: 'center',
  },
  topIconContainer: {
    marginTop: -69,
    marginBottom: 20,
    zIndex: 10,
  },
  topIconCircle: {
    position: 'absolute',
    top: 10,
    left: 70,
    width: 60,
    height: 60,
    borderRadius: 60 / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginVertical: 10,
  },
});

export default style;
