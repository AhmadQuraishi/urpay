import * as React from 'react';
import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

const style = StyleSheet.create({
  miniCardContainer: {
    marginBottom: 15,
    marginRight: 10,
    alignItems: 'center',
  },
  miniCard: {
    width: 50,
    height: 50,
    alignItems: 'center',
    marginBottom: 10,
  },
  miniCardName: {
    margin: 0,
    textAlign: 'center',
    width: 60,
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
  change: {
    width: '90%',
    height: 50,
    borderRadius: 10,
    // textAlign: 'center',
    backgroundColor: AppStylesV2.secondary_yellow,
    // flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  mainContainer: {
    width: '100%',
    // zIndex: 1,
  },
  cancel: {
    width: '90%',
    height: 50,
    borderRadius: 10,
    borderColor: AppStylesV2.secondary_yellow,
    borderWidth: 0.5,
    backgroundColor: AppStylesV2.background_light,
    alignItems: 'center',
    padding: 10,
  },

  cartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    elevation: 700,
    bottom: AppStylesV2.tabs_height,
    width: '100%',
    zIndex: 5,
  },
  viewCartButton: {
    minWidth: '90%',
  },
  cart: {
    width: '90%',
    height: 50,
    borderRadius: 10,
    backgroundColor: AppStylesV2.secondary_yellow,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  amount: {flex: 1, alignItems: 'flex-end', paddingRight: 20},

  productCardButton: {
    marginBottom: 16,
    marginHorizontal: 16,
  },
  coverImageContainer: {
    width: '100%',
    height: 250,
  },
  coverImage: {
    width: '100%',
    height: 250,
  },
  avatarContainer: {
    paddingHorizontal: 16,
    paddingTop: 32,
    marginTop: -12,
    marginBottom: 20,
    display: 'flex',
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFC',
    borderRadius: 16,
  },
  nameContainer: {
    flexDirection: 'column',
    flex: 1,
    paddingHorizontal: 12,
  },
  name: {
    marginBottom: 8,
  },
  street: {
    marginBottom: 8,
  },
  statusTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagsContainer: {
    display: 'flex',
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  minutesTag: {
    marginRight: 5,
  },
  distanceTag: {
    marginRight: 5,
  },
  buttonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 22,
    marginTop: 24,
  },
  branchChangeButton: {
    paddingHorizontal: 24,
    marginRight: 12,
  },
  viewDirectionButton: {
    paddingHorizontal: 24,
  },
  pageDivider: {
    marginVertical: 24,
    marginHorizontal: 16,
  },
  foodMenuText: {
    marginLeft: 16,
    marginBottom: 16,
  },
  tabs: {
    paddingLeft: 16,
  },
  footer: {
    paddingBottom: 20,
  },
  mainPageContainer: {
    backgroundColor: '#F9FAFC',
    flex: 1,
  },
  gradientHeaderContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    zIndex: 100,
  },
  gradient: {
    height: '100%',
    width: '100%',
  },
});

export default style;
