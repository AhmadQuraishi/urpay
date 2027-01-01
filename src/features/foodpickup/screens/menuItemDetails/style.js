import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

import {Util} from 'urpay/utils';

const style = StyleSheet.create({
  title: {
    //textAlign: 'center',
    padding: 20,
  },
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
    width: 50,
    height: 50,
    alignItems: 'center',
    marginBottom: 10,
  },
  cardContainer: {
    backgroundColor: AppStylesV2.background_light,
    marginBottom: 10,
    shadowOffset: {width: 0, height: 3},
    shadowRadius: 3,
    shadowOpacity: 1,
    shadowColor: 'rgba(193, 193, 193, 0.25)',
    justifyContent: 'center',
    width: '100%',
    height: 200,
    alignItems: 'center',
    flexDirection: 'column',
  },
  miniCardName: {
    margin: 0,
    textAlign: 'center',
    width: 60,
    color: 'red',
  },
  threeInRowItem: (index) => ({
    width: '29.3%',
    flexDirection: 'row',
    marginBottom: 15,
    marginRight: '3%',
    marginLeft: index % 3 == 0 ? '3%' : 0,
  }),
  twoInRowItem: (index) => ({
    width: '45.5%',
    flexDirection: 'row',
    marginBottom: 15,
    marginRight: '3%',
    marginLeft: index % 3 == 0 ? '3%' : 0,
  }),
  landingSearch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 10,
    borderRadius: AppStylesV2.border_radius,
    ...AppStylesV2.shadow(),
  },
  Card: {
    borderRadius: 12,
    flexDirection: 'row',
    marginBottom: 10,
    borderBottomColor: AppStylesV2.border_default,
    borderBottomWidth: 1,
  },
  item: {
    backgroundColor: AppStylesV2.background_light,
    // padding: 15,
    marginBottom: 10,
    // marginHorizontal: 5,
    // borderRadius: AppStylesV2.border_radius,
    shadowOffset: {width: 0, height: 3},
    shadowRadius: 3,
    shadowOpacity: 1,
    shadowColor: 'rgba(193, 193, 193, 0.25)',
    // elevation: 5,
    justifyContent: 'space-between',
    // alignItems: 'center',

    // marginTop: 5,
  },
  singleRow: {
    flexDirection: 'row',

    color: AppStylesV2.content_paragraph,
    paddingHorizontal: 10,
    alignItems: 'center',
    padding: 20,
    paddingTop: 20,
    justifyContent: 'space-between',
  },
  container: {
    // flexDirection: 'row',
    borderTopWidth: 0.5,
    borderColor: AppStylesV2.border_default,
    color: AppStylesV2.content_paragraph,
    // alignItems: 'center',
    paddingTop: 10,
    justifyContent: 'space-between',
  },

  cardIconStyle: {
    marginBottom: 10,
    marginLeft: 10,
  },

  cart: {
    width: '100%',
    height: 50,
    borderRadius: 10,
    backgroundColor: AppStylesV2.secondary_yellow,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  mainContainer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 2,
    marginBottom: 40,
  },

  insufficient: {
    width: '90%',
    height: 50,
    borderRadius: 10,
    // textAlign: 'center',
    backgroundColor: AppStylesV2.secondary_yellow,
    // flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    // marginTop: 10,
  },

  cartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  amount: {
    flex: 1,
    alignItems: 'flex-end',
    paddingRight: 20,
  },

  radioStyle: {
    justifyContent: 'space-between',
    flex: 1,
    // padding: 10,
    flexDirection: 'row-reverse',
  },
  radioStyle2: {
    justifyContent: 'space-between',
    flex: 1,
    // padding: 10,
    flexDirection: 'row-reverse',
    // marginBottom: 10,
    width: '100%',
    borderRadius: 5,
  },
});

export default style;
