import {StyleSheet} from 'react-native';
import {Util} from '../../util';

export const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_action,
      flex: 1,
      width: '100%',
      paddingTop: 70,
      paddingBottom: 24,
      position: 'absolute',
      right: -2 * Util.Functions.GetDeviceDimensions().width,
    },
    ticketTopContainer: {
      backgroundColor: AppStylesV2.background_light_10,
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      alignItems: 'flex-start',
      minHeight: 200,
      width: '100%',
    },
    ticketBottomContainer: {
      backgroundColor: AppStylesV2.background_light_10,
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
      backgroundColor: AppStylesV2.primary,
    },
    socialsContainer: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-around',
      padding: 24,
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
    detailsView: {paddingHorizontal: 15},
    titleContainer: {
      alignItems: 'center',
      margin: 16,
      marginTop: 20,
    },
    imgStyle: {
      zIndex: 100,
      alignSelf: 'center',
      position: 'absolute',
      top: -50,
    },
  });
