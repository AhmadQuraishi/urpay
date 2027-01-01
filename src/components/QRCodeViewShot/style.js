import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils/index';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_action,
      flex: 1,
      height: Util.Functions.GetDeviceDimensions().height,
      width: Util.Functions.GetDeviceDimensions().width,
      paddingTop: Util.Functions.GetDeviceDimensions().height / 7,
      paddingBottom: 24,
      position: 'absolute',
    },
    ticketTopContainer: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 36.25,
      borderTopRightRadius: 5,
      alignItems: 'center',
      paddingBottom: 60,
      width: '100%',
    },
    imgStyle: {
      height: Util.Functions.GetDeviceDimensions().width * 0.2,
      width: Util.Functions.GetDeviceDimensions().width * 0.2,
      zIndex: 100,
      alignSelf: 'center',
      position: 'absolute',
      top: -45,
    },
    userName: {
      fontWeight: '700',
      lineHeight: 20,
      marginBottom: 40,
      marginHorizontal: 16,
    },
    qrContainer: {
      alignSelf: 'center',
      backgroundColor: AppStylesV2.background_light,
    },
    qrImageContainer: {
      alignSelf: 'center',
      backgroundColor: AppStylesV2.background_light,
      width: 120,
      height: 120,
    },
    urPaLogo: {
      alignSelf: 'center',
      marginTop: Util.Functions.GetDeviceDimensions().width / 5,
    },
    accountDetailsContainer: {
      alignSelf: 'stretch',
      marginHorizontal: 27,
      marginBottom: 12,
    },
    databox: {
      alignSelf: 'stretch',
      alignItems: 'flex-start',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    dataKey: {
      fontFamily: 'SF Pro',
      fontWeight: '500',
      lineHeight: 12,
      marginBottom: 4,
    },
    dataVal: {
      fontFamily: 'SF Pro',
      fontWeight: '500',
      lineHeight: 17,
    },
    databoxInner: {
      justifyContent: 'center',
    },
    separator: {
      height: 1,
      alignSelf: 'stretch',
      backgroundColor: AppStylesV2.background_dark,
      marginVertical: 12,
      // requestStyleLogo: {
      //   marginTop: Util.Functions.GetDeviceDimensions().width / 8,
    },
    moneyAmountBox: {
      alignSelf: 'center',
      paddingHorizontal: 9,
      paddingVertical: 8,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20.24,
      borderTopRightRadius: 2.53,
      marginBottom: 24,
      backgroundColor: AppStylesV2.new_color_17,
    },
    amount: {
      fontWeight: '700',
      color: AppStylesV2.solid_color_23,
    },
    reqDescription: {
      marginTop: 22,
      marginBottom: 6,
    },
    screenPadding: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
  });
