import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_action,
      flex: 1,
      height: Util.Functions.GetDeviceDimensions().height,
      width: Util.Functions.GetDeviceDimensions().width,
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
    },
    contentContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    ticketTopContainer: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 16,
      padding: 24,
      paddingTop: 32,
      paddingBottom: 40,
      alignItems: 'center',
      width: 280,
    },
    logoContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: -56,
      marginBottom: 12,
    },
    logoImage: {
      alignSelf: 'center',
      width: 64,
      height: 64,
    },
    userName: {
      marginBottom: 24,
    },
    qrCodeContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 200,
      height: 200,
    },
    qrSvg: {
      width: '100%',
      height: '100%',
    },
    footerContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 24,
    },
    footerLogo: {
      alignSelf: 'center',
    },
  });

export default styles;

