import {StyleSheet} from 'react-native';
import {lightShadow} from 'src/v2/features/marketplace/util';
import {Util} from 'urpay/utils/index';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    cell: {
      width: '100%',
      ...lightShadow({
        elevation: 12,
        shadowColor: Util.Functions.IsIOS()
          ? AppStylesV2.background_dark_30
          : AppStylesV2.background_dark_10,
      }),
      borderWidth: 0.1,
      borderRadius: 12,
    },
    flexFill: {
      flex: 1,
    },
    imagesCarousel: {},
    priceHolder: {
      position: 'absolute',
      top: 10,
      left: 13,
    },
    flexRow: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 2,
    },
    currencyStyles: {
      paddingTop: 4,
    },
    reducedOpacity: {
      opacity: 0.5,
    },
  });

export default styles;
