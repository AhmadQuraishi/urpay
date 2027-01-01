import {StyleSheet} from 'react-native';
import {Util} from 'src/util';

const styles = (AppStylesV2) => {
  const bannerWidth =
    Util.Functions.GetDeviceDimensions().width - 2 * AppStylesV2.page_padding;
  const bannerHeight = bannerWidth * (70 / 343);

  return StyleSheet.create({
    banner: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: bannerWidth,
      height: bannerHeight,
      backgroundColor: AppStylesV2.background_action,
      borderRadius: AppStylesV2.page_padding,
      padding: AppStylesV2.page_padding,
      overflow: 'hidden',
      marginVertical: AppStylesV2.page_padding,
    },
    leftBanner: {
      flexGrow: 1,
      rowGap: 2,
    },
    comingSoon: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 2,
    },
  });
};

export default styles;
