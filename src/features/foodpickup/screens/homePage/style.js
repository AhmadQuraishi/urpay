import * as React from 'react';
import {StyleSheet, Dimensions, View} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

const style = StyleSheet.create({
  title: {},
  whishlistIcon: {
    position: 'absolute',
    right: 7,
    top: -10,
    elevation: 601,
    zIndex: 5,
  },
  miniCardContainer: (index) => ({
    marginBottom: 15,
    marginRight: '3%',
    marginLeft: index == 0 ? '3%' : 0,
    alignItems: 'center',
  }),
  miniCard: {
    // width: 'auto',
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    flexDirection: 'row',
    marginLeft: 10,
    // justifyContent: 'space-between',
    borderRadius: 20 / 2,
    borderWidth: 0.8,

    // paddings: 19
  },
  pastOrders: {
    // borderWidth: 0.5,
    // borderRadius: 5,
    // borderColor:'red',
    // padding:10,
    // margin:5
  },
  activeTabMultipleOption: {
    borderBottomWidth: 2,
    borderBottomColor: 'red',
  },
  notActiveTabMultipleOption: {
    borderBottomWidth: 2,
    borderBottomColor: 'green',
  },
  mapView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingRight: 8,
    alignContent: 'center',
    // alignItems: 'center',
    marginTop: 20,
    display: 'flex',
    // backgroundColor: 'red',
  },
  miniCardName: {
    marginLeft: 6,
    textAlign: 'center',
    // width: 80,
  },
  miniCardNameALL: {
    margin: 8,
    textAlign: 'center',
  },
  threeInRowItem: (index) => ({
    width: '29.3%',
    // flexDirection: 'row',
    marginBottom: 15,
    marginRight: '3%',
    marginLeft: index % 3 == 0 ? '3%' : 0,
  }),
  twoInRowItem: {
    width: '100%',
    marginBottom: 12,
    paddingHorizontal: AppStylesV2.page_padding,
  },
  landingSearch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: AppStylesV2.border_radius,
    ...AppStylesV2.shadow(),
  },
  button: {
    position: 'absolute',
    bottom: 50,
    width: '80%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default style;
