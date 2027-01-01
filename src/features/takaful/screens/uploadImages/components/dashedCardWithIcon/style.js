import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      height: 105,
      alignItems: 'center',
      justifyContent: 'space-evenly',
      borderRadius: AppStylesV2.border_radius,
      borderTopLeftRadius: AppStylesV2.border_radius_sharp,
      paddingVertical: AppStylesV2.page_padding,
      paddingHorizontal: 8,
    },
    shadow: {
      shadowColor: AppStylesV2.shadow,
      shadowOffset: {
        width: 1,
        height: 0,
      },
      shadowOpacity: 5,
    },
    IsNew: {
      position: 'absolute',
      left: 0,
      top: 15,
      backgroundColor: AppStylesV2.background_default,
      padding: 4,
      alignItems: 'center',
      justifyContent: 'center',
      borderTopRightRadius: 15,
      borderBottomRightRadius: 15,
    },
    lableStyle: {
      marginHorizontal: 5,
      marginTop: 5,
    },
    imageStlye: {
      width: 32,
      height: 32,
    },
  });

export default style;
