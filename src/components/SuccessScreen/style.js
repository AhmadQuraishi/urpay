import {StyleSheet} from 'react-native';
import {Util} from 'src/util';

const {height, width} = Util.Functions.GetDeviceDimensions();

export const style = (props, AppStylesV2) => {
  const isBannerSuccess = props.withBanner && props.success;
  const iconSize = isBannerSuccess ? height / 5 : width * 0.7;
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_action,
      paddingTop: props.top,
    },
    opacityView: {
      backgroundColor: AppStylesV2.background_light_10,
      borderRadius: AppStylesV2.border_radius,
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: props.top,
    },

    semiCirclesView: {
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: isBannerSuccess ? 70 : 120,
      paddingBottom: AppStylesV2.page_padding,
    },
    circle: {
      marginHorizontal: 2,
      width: 24,
      height: 24,
      borderRadius: 14,
      backgroundColor: AppStylesV2.background_action,
    },
    dashedLine: {
      marginHorizontal: 8,
      width: 24,
      height: 24,
      borderRadius: 24,
      backgroundColor: AppStylesV2.background_action,
    },
    lottieStyle: {
      height: iconSize,
      width: iconSize,
      alignSelf: 'center',
      top: isBannerSuccess ? 0 : 15,
    },
    mainSection: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 20,
    },
    circlesView: {
      flexDirection: 'row',
      alignItems: 'center',
      position: 'absolute',
      bottom: -12,
    },
    bannerContainer: {
      height: height / 6,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
    },
    width100: {width: '100%'},
    rightIconContainer: {
      top: 45,
      position: 'absolute',
      right: -5,
    },
    IconContainer: {
      padding: 10,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: `rgba(${Util.Functions.HexToRgb(AppStylesV2.background_light)},0.1)`,
    },
  });
};
