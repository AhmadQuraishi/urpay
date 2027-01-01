import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      width: Util.Functions.GetDeviceDimensions().width * 0.65,
      height: 215,
      backgroundColor: 'transparent',
      ...AppStylesV2.shadow(),
    },
    fullWidthImg: {
      width: '100%',
      height: 128,
      overflow: 'hidden',
      borderBottomRightRadius: 0,
      borderBottomLeftRadius: 0,
      borderTopRightRadius: AppStylesV2.border_radius,
      borderTopLeftRadius: AppStylesV2.border_radius_sharp,
    },
    squircleView: {
      width: '100%',
      height: '100%',
      overflow: 'hidden',
    },
  });

export default styles;
