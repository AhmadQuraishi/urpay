import { StyleSheet } from 'react-native';
import { Util } from 'urpay/utils/index';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_action,
      flex: 1,
      width: '100%',
      paddingTop: 70,
      paddingBottom: 75,
      position: 'absolute',
      right: -2 * Util.Functions.GetDeviceDimensions().width,
    },
    ticketTopContainer: {
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      alignItems: 'flex-start',
      minHeight: 200,
      width: '100%',
    },
    ticketBottomContainer: {
      borderBottomRightRadius: 20,
      borderBottomLeftRadius: 20,
      width: '100%',
    },
    circleLeft: {
      position: 'absolute',
      left: -12,
    },
    circleRight: {
      position: 'absolute',
      right: -12,
    },
    dashedLine: {
      marginHorizontal: 2,
      width: 6,
      height: 2,
      borderRadius: 14,
      flex: 1,
      backgroundColor: AppStylesV2.primary,
    },
    circlesContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    circle: {
      marginHorizontal: 2,
      width: 24,
      height: 24,
      borderRadius: 14,
      backgroundColor: AppStylesV2.background_action,
    },
    detailsView: {
      paddingHorizontal: 15,
    },
    titleContainer: {
      alignItems: 'center',
      marginHorizontal: 16,
      marginTop: 8,
      marginBottom: 16,
    },
    centerAligned: {
      alignItems: 'center',
    },
    verticalPadding12: {
      paddingVertical: 12,
    },
    amountAlign: {
      alignSelf: 'flex-start',
    },
    fullWidth: {
      width: '100%',
    },
    rowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    logoContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 24,
      marginBottom: 10,
    },
    viewContainer: {
      marginHorizontal: 32,
      backgroundColor: AppStylesV2.content_inverted,
      borderRadius: 20,
    },
  });
