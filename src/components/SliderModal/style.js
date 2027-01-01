import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const {width, height} = Util.Functions.GetDeviceDimensions();

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      position: 'absolute',
      borderTopLeftRadius: 15,
      borderTopRightRadius: 15,
      bottom: 0,
      left: 0,
      elevation: 1,
      backgroundColor: AppStylesV2.background_light,
    },
    mainContainerNoModule: {
      position: 'absolute',
      backgroundColor: 'transparent',
      top: 0,
      left: 0,
      width: width,
      height: height,
    },
    closeIconContainer: {
      position: 'absolute',
      zIndex: 5,
      right: 15,
      top: 15,
      alignItems: 'flex-end',
      padding: 5,
    },
    overlay: {
      backgroundColor: AppStylesV2.background_dark,
      width: '100%',
      height: '100%',
      position: 'absolute',
    },
    headerContainer: {
      flexDirection: 'row',
      height: 50,
      paddingHorizontal: AppStylesV2.page_padding,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 20,
    },
    noBorderRadius: {
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0,
    },
    closeIcon: {
      position: 'absolute',
      right: 20,
    },
  });

export default style;
