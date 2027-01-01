import {StyleSheet} from 'react-native';
import {  getScreenHight } from 'urpay/utils/dimensionsUtil';

import languageUtil from 'urpay/utils/languageUtil';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    contentContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_action,
    },
    pageContainer: {
      justifyContent: 'center',
    },
    logoContainer: {
      flex: 4,
      justifyContent: 'center',
      alignItems: 'center',
    },
    gradient: {
      backgroundColor: AppStylesV2.background_default,
      flexGrow:1,
      height:getScreenHight(25),
      position:'absolute',
      bottom:0,
      right:0,
      left:0,
    },
    loginButton: {
      zIndex:99,
      marginBottom: AppStylesV2.page_padding,
    },
    title: {
      color: AppStylesV2.content_inverted,
    },
    topLeftL: {
      position: 'absolute',
      top: 0,
      left: 0,
      transform: [{scaleX: languageUtil.isRTL() ? -1 : 1}],
    },
    bottomLeft: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      zIndex: -1,
      transform: [{scaleX: languageUtil.isRTL() ? -1 : 1}],
    },
    buttonContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      flex: 1,
      justifyContent: 'flex-end',
    },
  });
