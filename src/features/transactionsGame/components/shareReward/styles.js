import {StyleSheet} from 'react-native';

import {Util} from 'src/util';

const styles = (AppStylesV2) => {
  const viewWidth =
    Util.Functions.GetDeviceDimensions().width - AppStylesV2.page_padding * 2;
  const viewHeight = (328 / 343) * viewWidth;
  return StyleSheet.create({
    viewShot: {
      position: 'absolute',
      zIndex: -1,
    },
    banner: {
      width: viewWidth,
      height: viewHeight,
      marginHorizontal: AppStylesV2.page_padding,
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_action,
      borderRadius: AppStylesV2.page_padding,
      padding: AppStylesV2.page_padding,
      overflow: 'hidden',
    },
    percentage: {
      position: 'absolute',
      justifyContent: 'center',
      alignItems: 'center',
      left: 5,
      right: 0,
      bottom: 25,
    },
    reward: {
      fontSize: 16,
      fontWeight: 'bold',
      color: 'white',
      zIndex: 1,
    },
    boxContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    glow: {
      width: 95,
      height: 125,
      position: 'absolute',
      backgroundColor: 'white',
      shadowColor: 'white',
      shadowOpacity: 1,
      shadowRadius: 60,
      shadowOffset: {
        width: 0,
        height: 0,
      },
    },
  });
};

export default styles;
