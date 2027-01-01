import {StyleSheet} from 'react-native';
import { getScreenHight, getScreenWidth } from 'urpay/utils/dimensionsUtil';
import {Util} from 'urpay/utils/index';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_action,
      // flex: 1,
      width: getScreenWidth(),
      padding:24,
      position: 'absolute',
      right: -2 * Util.Functions.GetDeviceDimensions().width,
      minHeight:getScreenHight(),
      // height:5000,
      justifyContent:"center"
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
      paddingHorizontal: 24,
    },
    titleContainer: {
      alignItems: 'center',
      margin: 16,
      marginTop: 20,
    },
    centerAligned: {
      alignItems: 'center',
    },
    verticalPadding12: {
      paddingVertical: 12,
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
      marginVertical: 10,
    },
    viewContainer: {
      
      backgroundColor: AppStylesV2.content_inverted,
      width:getScreenWidth() - 32 - 32,
      borderRadius: 20,
      paddingVertical:24,
      marginVertical:64,

      alignSelf:"center",
    },
  });

export default styles;
