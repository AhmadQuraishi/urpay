import {StyleSheet, ViewStyle} from 'react-native';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import type {IVRRemittanceAppStyles} from './type';

export default (AppStylesV2: IVRRemittanceAppStyles) =>
  StyleSheet.create({
    safeArea: {
      flex: 0,
      height: '100%',
      backgroundColor: AppStylesV2.background_default,
    },
    main: {
      backgroundColor: AppStylesV2.background_default,
      top: 0,
      height: '100%',
      alignItems: 'center',
      marginHorizontal: 22,
    },
    subtitle: {
      marginTop: 32,
    },
    counter: {
      marginTop: 51,
    },
    hint: {
      marginTop: 24,
    },
    buttonIconContainer: {
      padding: 14,
    },
    retryButton: {
      marginTop: 32,
      width: getScreenWidth(60),
    },
  });

export const getLottieStyle = (screenWidth: number): ViewStyle => ({
  height: screenWidth * 0.7,
  width: screenWidth * 0.5,
});
