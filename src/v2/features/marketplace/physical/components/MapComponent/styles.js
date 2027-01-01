import {StyleSheet} from 'react-native';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    map: {
      flex: 1,
    },
    searchAndHeaderContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      paddingHorizontal: 16,
      // zIndex: 10,
    },
    searchInput: {
      marginHorizontal: 16,
      marginTop: 16,
    },
    mapLocationIcon: {
      position: 'absolute',
      bottom: getScreenHight(40),
      end: 10,
      borderRadius: 50,
      alignSelf: 'center',
      // zIndex: 5,
    },
    locationDetailsContainer: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      // height: 307,
      paddingTop: 24,
      paddingHorizontal: 16,
      backgroundColor: AppStylesV2.background_light,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      // zIndex: 10,
      // shadowColor: '#000',
      // shadowOffset: {
      //   width: 0,
      //   height: -2,
      // },
      // shadowOpacity: 0.1,
      // shadowRadius: 3.84,
      // elevation: 5,
    },
    locationDetailsContainerWithKeyboard: {
      // This style will be applied when keyboard is visible
      // position: 'absolute',
      // bottom: 0,
      // height: 307,
    },
    locationAddress: {
      marginTop: 8,
    },
    switcherContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 24,
      marginTop: 16,
    },
    switcherLabel: {
      marginLeft: 8,
      marginTop: 10,
    },
    overridedInputField: {
      marginTop: 8,
    },
    confirmButton: {
      bottom: 0,
    },
    buttonContainer: {
      bottom: 32,
      position: 'absolute',
      width: '100%',
      alignSelf: 'center',
    },
    buttonContainerWithKeyboard: {
      // Adjust button position when keyboard is visible
      bottom: 16,
    },
    IconContainer: {
      borderRadius: 20,
      padding: 10,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.button_tertiary,
    },
    LinearGradient: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 5,
    },
    keyboardAvoiding: {
      flex: 1,
    },
  });

export default style;
