import {StyleSheet} from 'react-native';
// import {AppStylesV2} from 'src/AppV2.style';
import {Util} from 'urpay/utils/index';
const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 0,
      height: '100%',
      backgroundColor: AppStylesV2.background_default,
    },
    contentContainer: {alignItems: 'center', flex: 1},
    headerText: {marginBottom: 8, marginTop: 24},
    amountContainer: {marginVertical: 15},
    keyboardContainer: {
      width: '100%',
      alignItems: 'center',
      flex: 0,
      backgroundColor: AppStylesV2.background_default,
    },
    button: {width: '90%'},
    suggestionContainer: {marginVertical: 20},
  });

export const qrStyles = (AppStylesV2) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      alignSelf: 'stretch',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingBottom: 24,
    },
    title: {
      lineHeight: 31,
      marginVertical: 24,
    },
    qrContainer: {
      alignSelf: 'center',
      marginTop: 22,
      marginBottom: 16,
      backgroundColor: AppStylesV2.bg_color_1,
    },
    hint: {},
    description: {
      lineHeight: 17,
      marginVertical: 20,
    },
    shareOptionContainer: {
      alignSelf: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      marginTop: 14,
    },
    buttonContainer: {
      alignSelf: 'stretch',
      marginBottom: 15,
    },
    loadingContainer: {
      alignSelf: 'stretch',
      justifyContent: 'center',
      alignItems: 'center',
      height: Util.Functions.GetDeviceDimensions().height / 3,
    },
  });

export default style;
