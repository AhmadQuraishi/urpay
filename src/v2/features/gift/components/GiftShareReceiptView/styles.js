import {StyleSheet, Dimensions} from 'react-native';
import {Util} from 'urpay/utils/index';

const {width} = Dimensions.get('screen');

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_body,
      flex: 1,
      width: '100%',
      paddingTop: 40,
      paddingBottom: 40,
      paddingHorizontal: 24,
      position: 'absolute',
      right: -2 * Util.Functions.GetDeviceDimensions().width,
    },
    viewContainer: {
      backgroundColor: AppStylesV2.background_body,
      borderRadius: 24,
      overflow: 'hidden',
    },
    cardContainer: {
      width: '100%',
      alignItems: 'center',
      paddingTop: 40,
      paddingBottom: 40,
      paddingHorizontal: 20,
      minHeight: 450,
    },
    logoContainer: {
      width: '100%',
      alignItems: 'center',
    },
    giftBoxContainer: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    sprinklesIcon: {
      position: 'absolute',
    },
    giftIconWrapper: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    titleContainer: {
      width: '100%',
      alignItems: 'center',
    },
    descriptionContainer: {
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    senderContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
    },
  });

export default styles;
