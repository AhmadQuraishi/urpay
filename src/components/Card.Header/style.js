import {StyleSheet, I18nManager} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
  header: {
    //flex: 1,
    width: '100%',
    flexDirection: 'row',

    // alignItems: "flex-start",
    backgroundColor: 'transparent',
    //minHeight: AppStyles.header_height,
    paddingLeft: AppStyles.page_padding,
    paddingRight: AppStyles.page_padding,
    paddingTop: AppStyles.header_height / 1.5,
    // height: AppStyles.header_height,
    marginTop: -10,
  },
  // topContainer: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'flex-start',
  //   color:AppStyles.base_color_10,
  //  // backgroundColor: 'transparent',
  //
  // },
  textLeft: {
    paddingLeft: 5,
    fontSize: 15,
    color: AppStyles.base_color_10,
    fontWeight: 'bold',
    justifyContent: 'flex-start',

    // marginTop:-10
  },
  textRight: {
    paddingRight: 5,
    fontSize: 15,
    color: AppStyles.base_color_10,
    fontWeight: 'bold',

    // marginTop:-10
  },

  // floatView: {
  //   position: 'absolute',
  //   width: 100,
  //   height: 100,
  //   top: 200,
  //   left: 40,
  //   backgroundColor: 'green',
  // },
  childOne: {
    flex: 1,
    //top:-30,
    marginVertical: 30,
    width: '90%',
    alignSelf: 'center',
    // top: -20,
  },
});

export default style;
