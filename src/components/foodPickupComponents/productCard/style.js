import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      borderRadius: AppStylesV2.border_radius,
      alignItems: 'center',
      flexDirection: 'row',
      paddingVertical: 6,
      paddingHorizontal: 5,
    },
    fullWidthImg: {
      width: Util.Functions.GetDeviceDimensions().width * 0.22,
      height: 120,
      borderRadius: 8,
    },
    firstRow: {flexDirection: 'row', justifyContent: 'space-between'},
    thirdRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10,
    },
  });

export default style;
